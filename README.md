# 🌋 SEGARA-NAV

**Sistem Peringatan Dini Pelayaran dan Nelayan Berbasis Data Aktivitas Gunung Api Pulau dan Sebaran Abu Vulkanik (VONA)**

Dikembangkan untuk **MAGMA API HACK 2026** — *Badan Geologi, Kementerian Energi dan Sumber Daya Mineral (ESDM)*.

---

## 📖 Tentang Proyek

Indonesia memiliki puluhan gunung api aktif yang berlokasi di pulau-pulau kecil maupun perairan laut (seperti **G. Anak Krakatau**, **G. Ruang**, dan **G. Karangetang**) yang dikelilingi jalur pelayaran penyeberangan antar-pulau, kapal logistik, serta zona tangkap nelayan tradisional. Saat terjadi erupsi, ancaman utama di perairan bukan hanya gelombang pasang, melainkan **hujan abu vulkanik** yang dapat menurunkan jarak pandang nakhoda hingga nol meter serta merusak sistem ventilasi dan mesin kapal.

**SEGARA-NAV** hadir sebagai sistem navigasi dan peringatan dini maritim berbasis geospasial yang menerjemahkan data teknis vulkanologi dari **API MAGMA Indonesia** menjadi peta zona bahaya perairan yang mudah dipahami, dilengkapi deteksi keamanan rute pelayaran secara otomatis (*geofencing*) dan rekomendasi jalur memutar (*rerouting*).

---

## ✨ Fitur Utama

1. **Pantauan Gunung Api Kepulauan Real-Time**
   Mengintegrasikan data tingkat aktivitas vulkanik (Level I Normal hingga Level IV Awas), radius Kawasan Rawan Bencana (KRB), ketinggian kolom abu, serta arah dan jangkauan sebaran abu dari laporan **VONA** (*Volcano Observatory Notice*).
2. **Visualisasi Radius KRB & Poligon Sebaran Abu**
   Memetakan lingkaran zona terlarang (KRB) di sekeliling pulau gunung api serta poligon sektor berbentuk kipas yang mengikuti arah angin sebaran hujan abu di atas perairan.
3. **Pemetaan Koridor Pelayaran & Zona Nelayan**
   Menampilkan jalur kapal penyeberangan antar-pulau, koridor logistik, dan area tangkap nelayan dalam format geospasial (`GeoJSON`).
4. **Deteksi Keamanan Rute Otomatis (*Maritime Geofencing*)**
   Menghitung irisan spasial antara garis rute kapal dengan lingkaran KRB maupun poligon sebaran abu menggunakan mesin geospasial server-side (`Shapely`), lalu menetapkan status keselamatan rute:
   - 🟢 **AMAN BERLAYAR:** Jalur berada di luar radius KRB dan zona sebaran abu.
   - 🟡 **WASPADA ABU:** Jalur bersinggungan dengan potensi hujan abu tipis.
   - 🔴 **BAHAYA • TUNDA:** Jalur memotong radius KRB atau berada di sektor abu padat Level IV.
5. **Rekomendasi Rute Memutar (*Rerouting*) & Protokol Nakhoda**
   Menampilkan opsi jalur alternatif di luar zona bahaya beserta panduan mitigasi cepat bagi awak kapal (perlindungan filter udara mesin, aktivasi radar navigasi, dan jarak aman minimal).
6. **Cek Keamanan Posisi Mandiri (GPS & Klik Peta)**
   Memanfaatkan **HTML5 Geolocation API** bawaan perangkat (serta interaksi klik langsung di peta) untuk menghitung jarak kapal ke pusat kawah dan memeriksa keamanan posisi nelayan secara instan.
7. **Simulator Erupsi (*Live Demo Mode*)**
   Panel kontrol interaktif untuk mensimulasikan perubahan status gunung api, arah angin, dan jangkauan kolom abu secara *real-time* saat pengujian maupun presentasi.

---

## 🛠️ Arsitektur & Tech Stack

| Komponen | Teknologi | Kegunaan |
| :--- | :--- | :--- |
| **Sumber Data Utama** | **API MAGMA Indonesia** | Data aktivitas gunung api pulau, radius KRB, dan laporan sebaran abu VONA |
| **Backend & API Server** | **Python 3.10+, FastAPI, Uvicorn** | Penarikan data API MAGMA, manajemen kredensial, *caching*, dan REST API internal |
| **Geospatial Engine** | **Shapely** | Perhitungan irisan poligon abu, radius KRB, jarak kawah, dan status rute kapal |
| **Frontend & Peta** | **HTML5, CSS3, JavaScript, Leaflet.js** | Antarmuka maritim responsif & visualisasi peta interaktif bebas biaya *API Key* |
| **Pelacakan Lokasi** | **HTML5 Geolocation API** | Pembacaan koordinat GPS perangkat kapal/nelayan secara langsung di browser |

---

## 📁 Struktur Direktori

```text
SEGARA-NAV/
├── backend/
│   ├── main.py              # Entry point FastAPI & endpoint REST API
│   ├── geo_engine.py        # Logika geofencing maritim berbasis Shapely
│   ├── magma_client.py      # Klien pengambil data API MAGMA Indonesia & fallback mock
│   ├── mock_magma.json      # Dataset simulasi gunung api pulau & VONA
│   └── requirements.txt     # Daftar dependensi Python
├── frontend/
│   ├── index.html           # Antarmuka utama peta maritim & simulator erupsi
│   ├── style.css            # Styling tema maritim responsif
│   └── app.js               # Logika interaksi peta Leaflet, GPS, & integrasi backend
├── .env.example             # Template konfigurasi environment variable
├── .gitignore
└── README.md
```

---

## 🚀 Cara Menjalankan Proyek Secara Lokal

### 1. Kloning Repositori
```bash
git clone [https://github.com/KulkasBack/SEGARA-NAV.git](https://github.com/KulkasBack/SEGARA-NAV.git)
cd SEGARA-NAV
```

### 2. Konfigurasi Environment Variable
Salin file `.env.example` menjadi `.env` di folder utama atau `backend/`, lalu sesuaikan kredensial API MAGMA:
```bash
cp .env.example .env
```

Isi konfigurasi pada `.env`:
```env
MAGMA_API_URL=[https://api-magma.esdm.go.id/v1](https://api-magma.esdm.go.id/v1)
MAGMA_API_KEY=masukkan_api_key_magma_anda
USE_MOCK_DATA=true
```
> **Catatan:** Setel `USE_MOCK_DATA=false` untuk menarik data langsung dari server API MAGMA Indonesia, atau `true` saat menguji skenario simulasi lokal.

### 3. Jalankan Backend (FastAPI)
```bash
cd backend
python -m venv venv

# Aktifkan virtual environment:
# Windows:
venv\Scripts\activate
# Linux / macOS:
source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
Server backend akan berjalan di `http://127.0.0.1:8000` (dokumentasi interaktif Swagger tersedia di `http://127.0.0.1:8000/docs`).

### 4. Jalankan Frontend
Buka terminal baru pada direktori `frontend/`, lalu jalankan server statis lokal (diperlukan agar fitur `navigator.geolocation` GPS diizinkan oleh browser):
```bash
cd frontend
python -m http.server 5500
```
Akses aplikasi melalui browser di **`http://localhost:5500`**.

---

## 🔌 Ringkasan Endpoint API Internal

| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Memeriksa status server dan mode sumber data (`live` atau `mock`) |
| `GET` | `/api/volcanoes` | Mengambil daftar gunung api pulau, status VONA, dan hasil evaluasi koridor pelayaran |
| `POST` | `/api/simulate` | Mengevaluasi ulang status rute berdasarkan parameter simulasi level, arah angin, dan jangkauan abu |
| `POST` | `/api/check-point` | Mengecek jarak dan status keamanan koordinat kapal/nelayan (`lat`, `lng`) terhadap zona bahaya |

---

## 👥 Tim Pengembang — The Blackest Anomaly

**Program Studi Teknik Informatika — Fakultas Teknik dan Teknologi Kemaritiman (FTTK)**  
**Universitas Maritim Raja Ali Haji (UMRAH)**

- **Arya Dwiputra Handika** (`2501020086`) 
- **Adey Devana** (`2501020082`)
- **Rizqi Wijaya** (`2501020093`) 
- **Oza Fahrurozi** (`2501020084`) 