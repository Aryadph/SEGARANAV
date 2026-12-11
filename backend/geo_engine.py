import math
import re
from typing import Optional
from shapely.geometry import Point, Polygon, LineString, mapping

# Konversi arah mata angin Inggris (dari field vch_other MAGMA) ke azimuth derajat (0° = Utara)
DIRECTION_AZIMUTH = {
    "north": 0.0,
    "north-northeast": 22.5,
    "northeast": 45.0,
    "east-northeast": 67.5,
    "east": 90.0,
    "east-southeast": 112.5,
    "southeast": 135.0,
    "south-southeast": 157.5,
    "south": 180.0,
    "south-southwest": 202.5,
    "southwest": 225.0,
    "west-southwest": 247.5,
    "west": 270.0,
    "west-northwest": 292.5,
    "northwest": 315.0,
    "north-northwest": 337.5,
}


def parse_ash_direction(vch_other: Optional[str]) -> Optional[float]:
    """Mengekstrak arah tujuan sebaran abu (azimuth derajat) dari teks vch_other VONA."""
    if not vch_other:
        return None
    text = vch_other.lower()

    # Prioritaskan frasa tujuan seperti "to northwest", "toward east", "to the south"
    match = re.search(
        r"(?:to|toward|towards)\s+(?:the\s+)?([a-z]+(?:-[a-z]+)?)", text
    )
    if match:
        direction = match.group(1)
        if direction in DIRECTION_AZIMUTH:
            return DIRECTION_AZIMUTH[direction]

    # Fallback: cari arah mata angin terpanjang yang muncul di teks
    for name in sorted(DIRECTION_AZIMUTH.keys(), key=len, reverse=True):
        if re.search(rf"\b{name}\b", text):
            return DIRECTION_AZIMUTH[name]

    return None


def destination_point(lat: float, lon: float, bearing_deg: float, distance_km: float) -> tuple[float, float]:
    """Menghitung koordinat (lon, lat) baru dari titik asal berdasarkan azimuth dan jarak (km)."""
    R = 6371.0
    bearing = math.radians(bearing_deg)
    lat1 = math.radians(lat)
    lon1 = math.radians(lon)
    angular_dist = distance_km / R

    lat2 = math.asin(
        math.sin(lat1) * math.cos(angular_dist)
        + math.cos(lat1) * math.sin(angular_dist) * math.cos(bearing)
    )
    lon2 = lon1 + math.atan2(
        math.sin(bearing) * math.sin(angular_dist) * math.cos(lat1),
        math.cos(angular_dist) - math.sin(lat1) * math.sin(lat2),
    )
    return (round(math.degrees(lon2), 6), round(math.degrees(lat2), 6))


def haversine_km(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """Menghitung jarak permukaan bumi (km) antara dua titik koordinat."""
    R = 6371.0
    d_lat = math.radians(lat2 - lat1)
    d_lon = math.radians(lon2 - lon1)
    a = (
        math.sin(d_lat / 2) ** 2
        + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(d_lon / 2) ** 2
    )
    return round(2 * R * math.asin(math.sqrt(a)), 2)


def build_krb_polygon(lat: float, lon: float, radius_km: float = 5.0, steps: int = 48) -> Polygon:
    """Membuat poligon lingkaran radius eksklusi KRB di sekitar kawah."""
    coords = []
    for i in range(steps + 1):
        angle = (360.0 / steps) * i
        coords.append(destination_point(lat, lon, angle, radius_km))
    return Polygon(coords)


def build_ash_sector_polygon(
    lat: float,
    lon: float,
    azimuth_deg: float,
    distance_km: float = 22.0,
    spread_deg: float = 35.0,
    steps: int = 24,
) -> Polygon:
    """Membuat poligon sektor kerucut sebaran abu vulkanik berdasarkan arah angin VONA."""
    origin = (round(lon, 6), round(lat, 6))
    coords = [origin]
    start_angle = azimuth_deg - (spread_deg / 2.0)
    for i in range(steps + 1):
        angle = (start_angle + (spread_deg * i / steps)) % 360.0
        coords.append(destination_point(lat, lon, angle, distance_km))
    coords.append(origin)
    return Polygon(coords)


def evaluate_hazard_zones(
    volcano_lat: float,
    volcano_lon: float,
    krb_radius_km: float = 5.0,
    vch_other: Optional[str] = None,
    ash_distance_km: float = 22.0,
    ship_lat: Optional[float] = None,
    ship_lon: Optional[float] = None,
    corridors: Optional[list[dict]] = None,
) -> dict:
    """Menghasilkan GeoJSON zona bahaya sekaligus mengevaluasi keamanan titik kapal & rute laut."""
    krb_poly = build_krb_polygon(volcano_lat, volcano_lon, krb_radius_km)
    azimuth = parse_ash_direction(vch_other)
    ash_poly = (
        build_ash_sector_polygon(volcano_lat, volcano_lon, azimuth, ash_distance_km)
        if azimuth is not None
        else None
    )

    result = {
        "volcano_coords": {"lat": volcano_lat, "lon": volcano_lon},
        "krb_radius_km": krb_radius_km,
        "ash_azimuth_deg": azimuth,
        "ash_distance_km": ash_distance_km if ash_poly else 0.0,
        "geojson": {
            "krb_zone": mapping(krb_poly),
            "ash_sector": mapping(ash_poly) if ash_poly else None,
        },
        "ship_status": None,
        "corridor_statuses": [],
    }

    # Evaluasi posisi GPS kapal jika dikirimkan
    if ship_lat is not None and ship_lon is not None:
        ship_pt = Point(ship_lon, ship_lat)
        dist = haversine_km(volcano_lat, volcano_lon, ship_lat, ship_lon)
        if ship_pt.within(krb_poly):
            status = "BAHAYA"
            message = f"Kapal berada di dalam radius eksklusi KRB ({dist} km dari kawah). Segera menjauh!"
        elif ash_poly is not None and ship_pt.within(ash_poly):
            status = "WASPADA"
            message = f"Kapal berada di jalur sektor sebaran abu vulkanik ({dist} km dari kawah)."
        else:
            status = "AMAN"
            message = f"Posisi kapal aman di luar zona KRB dan sektor abu ({dist} km dari kawah)."

        result["ship_status"] = {
            "status": status,
            "distance_km": dist,
            "message": message,
        }

    # Evaluasi koridor pelayaran (LineString) jika dikirimkan
    for item in corridors or []:
        raw_coords = item.get("coordinates", [])  # format [[lat, lon], ...]
        if len(raw_coords) < 2:
            continue
        line = LineString([(pt[1], pt[0]) for pt in raw_coords])
        in_krb = line.intersects(krb_poly)
        in_ash = ash_poly is not None and line.intersects(ash_poly)

        if in_krb:
            c_status = "TERTUTUP"
            c_msg = "Koridor memotong zona eksklusi KRB. Gunakan rute alternatif."
        elif in_ash:
            c_status = "WASPADA ABU"
            c_msg = "Koridor melintasi sektor sebaran abu vulkanik VONA."
        else:
            c_status = "AMAN BERLAYAR"
            c_msg = "Berada di luar radius KRB maupun sektor sebaran abu vulkanik."

        result["corridor_statuses"].append(
            {
                "id": item.get("id"),
                "name": item.get("name"),
                "status": c_status,
                "message": c_msg,
            }
        )

    return result