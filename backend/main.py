import asyncio
import json
import os
import time
from pathlib import Path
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

OVERPASS_MIRRORS = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
    "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
]

BROWSER_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/131.0.0.0 Safari/537.36"
    ),
    "Accept": "application/json, text/plain, */*",
    "Accept-Language": "id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7",
    "Origin": "https://magma.esdm.go.id",
    "Referer": "https://magma.esdm.go.id/",
}

SNAPSHOT_FILE = Path(__file__).parent / "magma_snapshot.json"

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
_token_lock = asyncio.Lock()
_overpass_cache: dict[str, tuple[float, dict]] = {}
_magma_memory_fallback: dict[str, dict] = {}
OVERPASS_CACHE_TTL = 1800  # 30 menit


def _load_snapshot_fallback(endpoint_path: str, params: dict) -> Optional[dict]:
    """Mengambil data cadangan dari memori atau magma_snapshot.json jika WAF F5 memblokir IP cloud."""
    cache_key = f"{endpoint_path}:{json.dumps(params, sort_keys=True)}"
    if cache_key in _magma_memory_fallback:
        return _magma_memory_fallback[cache_key]

    if SNAPSHOT_FILE.exists():
        try:
            snapshot_data = json.loads(SNAPSHOT_FILE.read_text(encoding="utf-8"))
            if cache_key in snapshot_data:
                return snapshot_data[cache_key]
            if endpoint_path in snapshot_data:
                return snapshot_data[endpoint_path]
        except Exception:
            pass
    return None


def _save_memory_fallback(endpoint_path: str, params: dict, payload: dict) -> None:
    cache_key = f"{endpoint_path}:{json.dumps(params, sort_keys=True)}"
    _magma_memory_fallback[cache_key] = payload
    try:
        existing = {}
        if SNAPSHOT_FILE.exists():
            existing = json.loads(SNAPSHOT_FILE.read_text(encoding="utf-8"))
        existing[cache_key] = payload
        existing[endpoint_path] = payload
        SNAPSHOT_FILE.write_text(json.dumps(existing, ensure_ascii=False, indent=2), encoding="utf-8")
    except Exception:
        pass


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

    async with _token_lock:
        now = time.time()
        if not force_refresh and _token_cache["access_token"] and now < _token_cache["expires_at"]:
            return _token_cache["access_token"]

        if not MAGMA_APP_ID or not MAGMA_SECRET_KEY:
            raise HTTPException(
                status_code=500,
                detail="MAGMA_APP_ID atau MAGMA_SECRET_KEY masih kosong di Environment Variables",
            )

        auth_base = MAGMA_BASE_URL.removesuffix("/v2")
        login_url = f"{auth_base}/login/stakeholder"
        creds = {"app_id": MAGMA_APP_ID, "secret_key": MAGMA_SECRET_KEY}

        async with httpx.AsyncClient(timeout=20.0, headers=BROWSER_HEADERS) as client:
            resp = await client.get(login_url, params=creds)
            if resp.status_code != 200:
                resp = await client.post(login_url, data=creds)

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

    try:
        token = await get_magma_token()
        headers = {
            **BROWSER_HEADERS,
            "Authorization": f"Bearer {token}",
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

        data = resp.json()
        _save_memory_fallback(endpoint_path, clean_params, data)
        return data

    except HTTPException as exc:
        fallback = _load_snapshot_fallback(endpoint_path, clean_params)
        if fallback is not None:
            return fallback
        if exc.status_code == 403 and "Request Rejected" in str(exc.detail):
            return {
                "data": [],
                "source": "waf_blocked_fallback",
                "message": "IP Cloud diblokir F5 WAF ESDM; gunakan snapshot lokal.",
            }
        raise


# ========================
# ENDPOINT SEGARA-NAV
# ========================

@app.get("/")
@app.get("/api/health")
async def health_check():
    return {
        "status": "ok",
        "service": "SEGARA-NAV Backend",
        "magma_base_url": MAGMA_BASE_URL,
        "credentials_loaded": bool(MAGMA_APP_ID and MAGMA_SECRET_KEY),
        "snapshot_available": SNAPSHOT_FILE.exists(),
    }


@app.get("/volcanoes")
@app.get("/api/volcanoes")
async def get_volcano_list():
    """Daftar seluruh gunung api di Indonesia."""
    return await fetch_magma_v2("/volcano/list")


@app.get("/volcanoes/status")
@app.get("/api/volcanoes/status")
async def get_volcano_status():
    """Daftar gunung api beserta tingkat aktivitas (Level I - IV)."""
    return await fetch_magma_v2("/volcano/list/status")


@app.get("/vona")
@app.get("/api/vona")
async def get_vona_list(page: int = Query(1, ge=1)):
    """Daftar riwayat VONA."""
    return await fetch_magma_v2("/volcano/vona", params={"page": page})


@app.get("/vona/latest")
@app.get("/api/vona/latest")
async def get_vona_latest():
    """Data VONA paling terkini."""
    return await fetch_magma_v2("/volcano/vona/latest")


@app.get("/vona/filter")
@app.get("/api/vona/filter")
async def filter_vona(
    code: Optional[str] = Query(None, description="Kode gunung api, misal: KRA, SMR"),
    start_date: Optional[str] = Query(None, description="Format YYYY-MM-DD"),
    end_date: Optional[str] = Query(None, description="Format YYYY-MM-DD"),
    page: int = Query(1, ge=1),
):
    """Filter data VONA berdasarkan kode gunung dan rentang tanggal."""
    try:
        return await fetch_magma_v2(
            "/volcano/vona/filter",
            params={"code": code, "start_date": start_date, "end_date": end_date, "page": page},
        )
    except HTTPException as exc:
        if exc.status_code == 400:
            return {"data": [], "message": f"Tidak ada catatan VONA untuk kode {code}"}
        raise


@app.get("/vona/{uuid}")
@app.get("/api/vona/{uuid}")
async def get_vona_detail(uuid: str):
    """Detail VONA berdasarkan UUID."""
    return await fetch_magma_v2(f"/volcano/vona/{uuid}")


@app.get("/var")
@app.get("/api/var")
async def get_eruption_reports(page: int = Query(1, ge=1)):
    """Daftar laporan aktivitas / letusan (VAR)."""
    return await fetch_magma_v2("/volcano/var", params={"page": page})


@app.get("/var/filter")
@app.get("/api/var/filter")
async def filter_eruption_reports(
    code: Optional[str] = Query(None, description="Kode gunung api, misal: KRA, SMR"),
    start_date: Optional[str] = Query(None, description="Format YYYY-MM-DD"),
    end_date: Optional[str] = Query(None, description="Format YYYY-MM-DD"),
    page: int = Query(1, ge=1),
):
    """Filter laporan letusan (VAR) berdasarkan kode gunung dan tanggal."""
    try:
        return await fetch_magma_v2(
            "/volcano/var/filter",
            params={"code": code, "start_date": start_date, "end_date": end_date, "page": page},
        )
    except HTTPException as exc:
        if exc.status_code == 400:
            return {"data": [], "message": f"Tidak ada catatan VAR untuk kode {code}"}
        raise


@app.get("/overpass")
@app.get("/maritime/overpass")
@app.get("/routes/overpass")
@app.get("/api/overpass")
@app.get("/api/maritime/overpass")
@app.get("/api/routes/overpass")
async def get_maritime_overpass(
    lat: float = Query(..., description="Latitude pusat pencarian"),
    lon: float = Query(..., description="Longitude pusat pencarian"),
    radius_km: float = Query(55.0, ge=1.0, le=150.0, description="Radius pencarian dalam km"),
):
    """Mengambil pelabuhan, dermaga, mercusuar, dan jalur feri dari Overpass API."""
    cache_key = f"{round(lat, 3)}:{round(lon, 3)}:{round(radius_km, 1)}"
    now = time.time()
    if cache_key in _overpass_cache:
        cached_at, cached_data = _overpass_cache[cache_key]
        if now - cached_at < OVERPASS_CACHE_TTL:
            return cached_data

    radius_m = int(radius_km * 1000)
    overpass_query = f"""
    [out:json][timeout:15];
    (
      node["harbour"="yes"](around:{radius_m},{lat},{lon});
      node["amenity"="ferry_terminal"](around:{radius_m},{lat},{lon});
      node["man_made"~"pier|lighthouse"](around:{radius_m},{lat},{lon});
      way["harbour"="yes"](around:{radius_m},{lat},{lon});
      way["amenity"="ferry_terminal"](around:{radius_m},{lat},{lon});
      way["route"="ferry"](around:{radius_m},{lat},{lon});
    );
    out center tags;
    """

    headers = {
        "User-Agent": "SEGARA-NAV/1.0 (MAGMA-API-HACK-2026)",
        "Content-Type": "application/x-www-form-urlencoded",
    }

    last_error = "Semua server Overpass tidak merespons"
    async with httpx.AsyncClient(timeout=18.0) as client:
        for mirror_url in OVERPASS_MIRRORS:
            try:
                resp = await client.post(mirror_url, data={"data": overpass_query}, headers=headers)
                if resp.status_code == 200:
                    payload = resp.json()
                    _overpass_cache[cache_key] = (now, payload)
                    return payload
                last_error = f"HTTP {resp.status_code} dari {mirror_url}"
            except Exception as err:
                last_error = str(err)

    raise HTTPException(status_code=502, detail=f"Gagal mengambil data Overpass: {last_error}")


class GeofenceRequest(BaseModel):
    volcano_lat: float
    volcano_lon: float
    krb_radius_km: float = 5.0
    vch_other: Optional[str] = None
    ash_distance_km: float = 22.0
    ship_lat: Optional[float] = None
    ship_lon: Optional[float] = None
    corridors: Optional[list[dict]] = None


@app.post("/geofence/evaluate")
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