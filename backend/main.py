import os
import time
from typing import Optional
import httpx
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from pydantic import BaseModel
from geo_engine import evaluate_hazard_zones

load_dotenv()

MAGMA_BASE_URL = os.getenv("MAGMA_BASE_URL", "https://vsi.esdm.go.id/data/api/v2").rstrip("/")
MAGMA_APP_ID = os.getenv("MAGMA_APP_ID", "").strip()
MAGMA_SECRET_KEY = os.getenv("MAGMA_SECRET_KEY", "").strip()
MAGMA_TOKEN_TTL = int(os.getenv("MAGMA_TOKEN_TTL_SECONDS", "3300"))
ALLOWED_ORIGINS = [
    origin.strip()
    for origin in os.getenv("ALLOWED_ORIGINS", "*").split(",")
    if origin.strip()
]

app = FastAPI(
    title="SEGARA-NAV Backend API",
    description="Proxy & Geofencing Engine untuk MAGMA Indonesia v2 (MAGMA API HACK 2026)",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS if ALLOWED_ORIGINS != ["*"] else ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

_token_cache = {
    "access_token": None,
    "expires_at": 0.0,
}


def _extract_token(payload: dict) -> Optional[str]:
    if not isinstance(payload, dict):
        return None
    if "token" in payload and isinstance(payload["token"], str):
        return payload["token"]
    if "access_token" in payload and isinstance(payload["access_token"], str):
        return payload["access_token"]
    data = payload.get("data")
    if isinstance(data, dict):
        return data.get("token") or data.get("access_token")
    return None


async def get_magma_token(force_refresh: bool = False) -> str:
    now = time.time()
    if not force_refresh and _token_cache["access_token"] and now < _token_cache["expires_at"]:
        return _token_cache["access_token"]

    if not MAGMA_APP_ID or not MAGMA_SECRET_KEY:
        raise HTTPException(
            status_code=500,
            detail="MAGMA_APP_ID atau MAGMA_SECRET_KEY masih kosong di file backend/.env",
        )

    # Otomatis potong /v2 untuk endpoint login stakeholder
    auth_base = MAGMA_BASE_URL.removesuffix("/v2")
    login_url = f"{auth_base}/login/stakeholder"
    creds = {"app_id": MAGMA_APP_ID, "secret_key": MAGMA_SECRET_KEY}
    headers = {"Accept": "application/json"}

    async with httpx.AsyncClient(timeout=20.0) as client:
        resp = await client.post(login_url, params=creds, headers=headers)
        if resp.status_code in (401, 405, 422):
            resp = await client.post(login_url, data=creds, headers=headers)
        if resp.status_code != 200:
            resp = await client.post(login_url, json=creds, headers=headers)
        if resp.status_code != 200:
            resp = await client.get(login_url, params=creds, headers=headers)

    if resp.status_code != 200:
        raise HTTPException(
            status_code=resp.status_code,
            detail=f"Gagal login ke MAGMA API ({login_url}): {resp.text}",
        )

    body = resp.json()
    token = _extract_token(body)
    if not token:
        raise HTTPException(
            status_code=500,
            detail=f"Token tidak ditemukan di respons login MAGMA: {body}",
        )

    _token_cache["access_token"] = token
    _token_cache["expires_at"] = now + MAGMA_TOKEN_TTL
    return token


async def fetch_magma_v2(endpoint_path: str, params: Optional[dict] = None) -> dict:
    clean_params = {k: v for k, v in (params or {}).items() if v is not None}
    api_v2_base = MAGMA_BASE_URL if MAGMA_BASE_URL.endswith("/v2") else f"{MAGMA_BASE_URL}/v2"
    url = f"{api_v2_base}{endpoint_path}"

    token = await get_magma_token()
    headers = {
        "Authorization": f"Bearer {token}",
        "Accept": "application/json",
    }

    async with httpx.AsyncClient(timeout=25.0) as client:
        resp = await client.get(url, headers=headers, params=clean_params)

        if resp.status_code == 401:
            token = await get_magma_token(force_refresh=True)
            headers["Authorization"] = f"Bearer {token}"
            resp = await client.get(url, headers=headers, params=clean_params)

    if resp.status_code != 200:
        raise HTTPException(
            status_code=resp.status_code,
            detail=f"MAGMA API Error ({endpoint_path}): {resp.text}",
        )

    return resp.json()


# ========================
# ENDPOINT SEGARA-NAV
# ========================

@app.get("/api/health")
async def health_check():
    return {
        "status": "ok",
        "service": "SEGARA-NAV Backend",
        "magma_base_url": MAGMA_BASE_URL,
        "credentials_loaded": bool(MAGMA_APP_ID and MAGMA_SECRET_KEY),
    }


@app.get("/api/volcanoes")
async def get_volcano_list():
    """Daftar seluruh gunung api di Indonesia."""
    return await fetch_magma_v2("/volcano/list")


@app.get("/api/volcanoes/status")
async def get_volcano_status():
    """Daftar gunung api beserta tingkat aktivitas (Level I - IV)."""
    return await fetch_magma_v2("/volcano/list/status")


@app.get("/api/vona")
async def get_vona_list(page: int = Query(1, ge=1)):
    """Daftar riwayat VONA."""
    return await fetch_magma_v2("/volcano/vona", params={"page": page})


@app.get("/api/vona/latest")
async def get_vona_latest():
    """Data VONA paling terkini."""
    return await fetch_magma_v2("/volcano/vona/latest")


@app.get("/api/vona/filter")
async def filter_vona(
    code: Optional[str] = Query(None, description="Kode gunung api, misal: KRA, SMR"),
    start_date: Optional[str] = Query(None, description="Format YYYY-MM-DD"),
    end_date: Optional[str] = Query(None, description="Format YYYY-MM-DD"),
    page: int = Query(1, ge=1),
):
    """Filter data VONA berdasarkan kode gunung dan rentang tanggal."""
    return await fetch_magma_v2(
        "/volcano/vona/filter",
        params={"code": code, "start_date": start_date, "end_date": end_date, "page": page},
    )


@app.get("/api/vona/{uuid}")
async def get_vona_detail(uuid: str):
    """Detail VONA berdasarkan UUID."""
    return await fetch_magma_v2(f"/volcano/vona/{uuid}")


@app.get("/api/var")
async def get_eruption_reports(page: int = Query(1, ge=1)):
    """Daftar laporan aktivitas / letusan (VAR)."""
    return await fetch_magma_v2("/volcano/var", params={"page": page})


@app.get("/api/var/filter")
async def filter_eruption_reports(
    code: Optional[str] = Query(None, description="Kode gunung api, misal: KRA, SMR"),
    start_date: Optional[str] = Query(None, description="Format YYYY-MM-DD"),
    end_date: Optional[str] = Query(None, description="Format YYYY-MM-DD"),
    page: int = Query(1, ge=1),
):
    """Filter laporan letusan (VAR) berdasarkan kode gunung dan tanggal."""
    return await fetch_magma_v2(
        "/volcano/var/filter",
        params={"code": code, "start_date": start_date, "end_date": end_date, "page": page},
    )
    
class GeofenceRequest(BaseModel):
    volcano_lat: float
    volcano_lon: float
    krb_radius_km: float = 5.0
    vch_other: Optional[str] = None
    ash_distance_km: float = 22.0
    ship_lat: Optional[float] = None
    ship_lon: Optional[float] = None
    corridors: Optional[list[dict]] = None

@app.post("/api/geofence/evaluate")
async def evaluate_maritime_geofence(payload: GeofenceRequest):
    """Menghitung poligon KRB & sektor abu VONA serta mengecek keamanan kapal/koridor laut."""
    return evaluate_hazard_zones(
        volcano_lat=payload.volcano_lat,
        volcano_lon=payload.volcano_lon,
        krb_radius_km=payload.krb_radius_km,
        vch_other=payload.vch_other,
        ash_distance_km=payload.ash_distance_km,
        ship_lat=payload.ship_lat,
        ship_lon=payload.ship_lon,
        corridors=payload.corridors,
    )