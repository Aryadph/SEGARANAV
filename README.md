# 🌋 SEGARA-NAV

**Sistem Navigasi Maritim & Peringatan Dini Bahaya Erupsi Gunung Api Berbasis Data MAGMA Indonesia (ESDM) dan GPS Satelit Offline-First**

Dikembangkan untuk **MAGMA API Hackathon 2026** — *Pusat Vulkanologi dan Mitigasi Bencana Geologi (PVMBG), Badan Geologi, Kementerian Energi dan Sumber Daya Mineral (ESDM)*.

> **Disclaimer:** Informasi aktivitas gunung api pada aplikasi ini bersumber dari **MAGMA Indonesia, PVMBG**. Aplikasi ini merupakan purwarupa sistem pendukung keputusan navigasi maritim dan **bukan merupakan kanal peringatan resmi PVMBG / Badan Geologi / Kementerian ESDM**.

---

## 📌 Daftar Tautan & Lokasi Berkas Pengumpulan (Panduan Juri)

Seluruh komponen dan materi pendukung pengumpulan **SEGARA-NAV** terintegrasi di dalam repositori dan rilisan GitHub ini dengan rincian akses berikut:

| No | Bahan Pengumpulan | Lokasi / Tautan Akses | Keterangan |
| :---: | :--- | :--- | :--- |
| **1** | **Aplikasi Web Live (HTTPS)** | [Buka Aplikasi Web SEGARA-NAV](https://aryadph.github.io/SEGARANAV) | Antarmuka peta maritim HTTPS yang terhubung ke backend REST API FastAPI di Vercel. |
| **2** | **Video Demonstrasi Singkat** | [Tonton Video Demo SEGARA-NAV](https://LINK_VIDEO_DEMO_KAMU) | Video panduan singkat (±2–3 menit) mencakup pemantauan MAGMA, *rerouting*, alarm bahaya, & mode *offline*. |
| **3** | **Aplikasi Native Android (`.apk`)** | [Unduh `id.segaranav.app-Signed.apk` (GitHub Releases)](https://github.com/Aryadph/SEGARANAV/releases/latest) | Paket instalasi Android (.NET 8 MAUI) siap pasang dengan akses GPS satelit native. |
| **4** | **Dokumentasi Singkat Aplikasi** | Bagian **Tentang Proyek** & **Fitur Utama** di bawah | Penjelasan masalah, solusi arsitektur *offline-first*, dan alur kerja sistem. |
| **5** | **Daftar Komponen & Dependensi** | Bagian **Arsitektur & Komponen Perangkat Lunak** di bawah | Rincian seluruh *library open-source*, versi, sumber resmi, serta jenis lisensi. |
| **6** | **Source Code Lengkap** | Folder `backend/`, `frontend/`, dan `mobile/` | Kode sumber backend FastAPI + Shapely, antarmuka Leaflet.js, dan proyek Android MAUI. |

---

## 📖 Tentang Proyek

Indonesia memiliki puluhan gunung api aktif yang berada di pulau-pulau kecil, wilayah pesisir, maupun dasar laut (seperti **G. Anak Krakatau**, **G. Lewotobi Laki-laki**, dan **G. Banua Wuhu**) yang dikelilingi jalur pelayaran penyeberangan antar-pulau, koridor logistik, serta zona tangkap nelayan tradisional. Saat terjadi erupsi, ancaman utama di perairan meliputi sebaran **hujan abu vulkanik (VONA)** yang dapat menurunkan jarak pandang hingga nol meter serta merusak mesin kapal, maupun **zona eksklusi permukaan** akibat bualan gas beracun dan penurunan daya apung kapal pada gunung api bawah laut.

**SEGARA-NAV** (*Maritime Volcanic-Ash & Hazard Early-Warning System*) hadir sebagai solusi navigasi dan peringatan dini maritim lintas platform (**Web & Aplikasi Native Android `.apk`**) yang mengintegrasikan API resmi **MAGMA Indonesia** dengan mesin analisis spasial dan arsitektur *offline-first* sehingga tetap berfungsi andal saat kapal berada di tengah laut lepas tanpa sinyal internet.

---

## ✨ Fitur Utama

1. **Integrasi Data Resmi MAGMA Indonesia & VONA**
   Menarik data tingkat aktivitas gunung api (Level I Normal hingga Level IV Awas), radius Kawasan Rawan Bencana (KRB), serta arah dan jangkauan sebaran kolom abu vulkanik (*Volcano Observatory Notice for Aviation* / VONA) secara aman melalui server backend dengan mekanisme *token caching* (maksimal 1 kali login per jam & mematuhi header `Retry-After`).
2. **Pemetaan Spasial & Layer Geohazard PVMBG**
   Memvisualisasikan lingkaran zona terlarang KRB, poligon sektor kipas sebaran abu sesuai arah angin, serta zona eksklusi gunung api bawah laut di atas basemap **OpenStreetMap**.
3. **Evaluasi Koridor Pelayaran & Zona Nelayan (*Maritime Geofencing*)**
   Menghitung irisan spasial antara koridor pelayaran aktif, pelabuhan, dan area tangkap nelayan terhadap zona KRB maupun sektor abu menggunakan mesin geospasial (`Shapely`):
   - 🟢 **AMAN BERLAYAR:** Jalur berada di luar radius KRB dan zona sebaran abu.
   - 🟡 **WASPADA ABU:** Jalur bersinggungan dengan sektor potensi hujan abu.
   - 🔴 **BAHAYA • TUNDA:** Jalur memotong radius KRB, zona eksklusi bawah laut, atau sektor abu Level IV.
4. **Rekomendasi Rute Memutar (*Rerouting*) & Protokol Keselamatan**
   Menyediakan jalur navigasi alternatif aman di luar poligon bahaya beserta panduan mitigasi taktis bagi nakhoda sesuai regulasi keselamatan maritim (SOLAS & UU No. 17/2008).
5. **Arsitektur *Offline-First*, GPS Satelit & Alarm Peringatan Dini**
   - **Offline Snapshot (`SegaraOfflineGuard`):** Menyimpan *cache* data vulkanik terbaru di perangkat sehingga peta, radius bahaya, dan evaluasi posisi tetap berjalan tanpa koneksi internet di tengah laut.
   - **Pelacakan GPS Satelit Native:** Membaca koordinat satelit perangkat Android secara langsung dan dilengkapi fitur simulasi intrusi kapal masuk zona bahaya (1-klik) dengan **alarm sirine audio dan getaran otomatis**.
6. **Simulator Skenario Erupsi (*Live Demo Mode*)**
   Panel interaktif untuk mensimulasikan perubahan level aktivitas gunung api, arah angin sebaran abu, dan jangkauan kolom abu secara *real-time*.

---

## 🛠️ Arsitektur & Komponen Perangkat Lunak

Sesuai ketentuan kompetisi MAGMA API Hackathon 2026, seluruh komponen runtime yang digunakan berbasis *open-source* dan SDK resmi platform:

| Komponen / Library | Versi | Peran dalam Sistem | Sumber / Repositori | Lisensi |
| :--- | :--- | :--- | :--- | :--- |
| **Python** | `3.10+` | Runtime server backend | `https://www.python.org` | PSF License (Open Source) |
| **FastAPI** | `0.115.x` | REST API server, proxy aman API MAGMA, & *token caching* | `https://github.com/tiangolo/fastapi` | MIT License |
| **Uvicorn** | `0.32.x` | ASGI web server untuk FastAPI | `https://github.com/encode/uvicorn` | BSD-3-Clause License |
| **Shapely** | `2.0.x` | Mesin analisis geospasial & *maritime geofencing* | `https://github.com/shapely/shapely` | BSD-3-Clause License |
| **HTTPX** | `0.27.x` | Klien HTTP asinkron ke API MAGMA ESDM | `https://github.com/encode/httpx` | BSD-3-Clause License |
| **Leaflet.js** | `1.9.4` | Pustaka rendering peta interaktif sisi klien | `https://leafletjs.com` | BSD-2-Clause License |
| **OpenStreetMap & Overpass** | `ODbL` | Basemap peta maritim & data spasial pelabuhan | `https://www.openstreetmap.org` | Open Database License (ODbL) |
| **.NET 8 SDK & .NET MAUI** | `8.0` | Pembungkus aplikasi native Android (`.apk`) & izin GPS WebView | `https://github.com/dotnet/maui` | MIT License |
| **Android Platform API** | `API 34` | Izin lokasi satelit (`ACCESS_FINE_LOCATION`) & WebView native | Android SDK (Google) | Apache-2.0 / Platform SDK |

---

## 📁 Struktur Direktori

```text
SEGARANAV/
├── backend/
│   ├── main.py                  # Entry point FastAPI, manajemen token MAGMA (TTL 1 jam), & REST API
│   ├── geo_engine.py            # Logika geofencing maritim berbasis Shapely
│   ├── magma_snapshot.json      # Dataset snapshot lokal untuk ketahanan offline & fallback
│   ├── requirements.txt         # Daftar dependensi Python
│   └── vercel.json              # Konfigurasi deployment serverless HTTPS di Vercel
├── frontend/
│   ├── index.html               # Antarmuka utama peta maritim, atribusi PVMBG, & simulator
│   ├── style.css                # Styling tema maritim responsif (Desktop & Mobile)
│   ├── script.js                # Logika peta Leaflet, GPS, evaluasi rute, & API client
│   ├── offline_guard.js         # Manajemen cache offline-first & alarm sirine/getar
│   └── SegaraNav.png            # Identitas visual radar kompas SEGARA-NAV
├── mobile/
│   ├── Platforms/Android/       # Konfigurasi AndroidManifest.xml & MainApplication.cs (izin lokasi)
│   ├── Resources/               # Ikon aplikasi, Splash Screen, & aset wwwroot Android
│   ├── MainPage.xaml.cs         # Konfigurasi WebView & GeoWebChromeClient GPS satelit
│   └── SegaraNavMaui.csproj     # Konfigurasi proyek .NET 8 MAUI Android
├── .env.example                 # Template konfigurasi environment variable (tanpa kredensial)
├── .gitignore                   # Perlindungan kredensial (.env) dan artefak build
└── README.md                    # Dokumentasi utama & panduan lokasi berkas untuk juri

```

> **Catatan Paket Instalasi Android (`.apk`):** Berkas rilis siap pasang `id.segaranav.app-Signed.apk` didistribusikan melalui halaman **[GitHub Releases](https://www.google.com/url?sa=E&source=gmail&q=https://github.com/Aryadph/SEGARANAV/releases/latest)** agar repositori tetap ringan dan bersih dari biner berukuran besar.

---

## 🚀 Cara Menjalankan & Membangun Aplikasi

### 1. Kloning Repositori

```bash
git clone [https://github.com/Aryadph/SEGARANAV.git](https://github.com/Aryadph/SEGARANAV.git)
cd SEGARANAV

```

### 2. Konfigurasi Environment Variable (Backend)

Salin berkas `.env.example` menjadi `.env` di dalam folder `backend/` (kredensial wajib disimpan hanya di sisi server dan tidak pernah disertakan pada kode frontend maupun repositori publik):

```bash
cp .env.example backend/.env

```

Isi variabel pada `backend/.env`:

```env
MAGMA_BASE_URL=[https://magma.esdm.go.id/api/v2](https://magma.esdm.go.id/api/v2)
MAGMA_APP_ID=masukkan_app_id_panitia
MAGMA_SECRET_KEY=masukkan_secret_key_panitia
MAGMA_TOKEN_TTL_SECONDS=3600

```

### 3. Menjalankan Server Backend (FastAPI)

```bash
cd backend
python -m venv venv

# Aktifkan virtual environment (Windows PowerShell):
venv\Scripts\Activate.ps1

pip install -r requirements.txt
uvicorn main:app --reload --port 8000

```

Server berjalan pada `http://127.0.0.1:8000` (atau pada endpoint HTTPS produksi di **Vercel**).

### 4. Menjalankan Versi Web (Frontend)

```bash
cd frontend
python -m http.server 5500

```

Buka **`http://localhost:5500`** melalui browser.

### 5. Membangun Aplikasi Native Android (`.apk`)

Pastikan aset `frontend/` telah disinkronkan ke `mobile/Resources/Raw/wwwroot/`, lalu kompilasi dan tandatangani APK rilis menggunakan .NET 8 SDK:

```powershell
Copy-Item -Path "frontend\*" -Destination "mobile\Resources\Raw\wwwroot\" -Recurse -Force
dotnet build mobile\SegaraNavMaui.csproj -f net8.0-android -c Release -t:SignAndroidPackage -p:AndroidPackageFormat=apk -p:PublishTrimmed=false -p:AndroidLinkMode=None -p:RunAOTCompilation=false

```

Berkas instalasi akan dihasilkan di `mobile/bin/Release/net8.0-android/id.segaranav.app-Signed.apk`.

---

## 🔒 Keamanan & Kepatuhan Teknis

* **Perlindungan Kredensial & Batas Token:** `MAGMA_APP_ID` dan `MAGMA_SECRET_KEY` disimpan eksklusif pada *Environment Variables* server (Vercel) melalui koneksi **HTTPS**. Backend menerapkan penyimpanan sementara (*in-memory token caching*) selama **1 jam (`3600` detik)** serta mematuhi header `Retry-After` dari server MAGMA sehingga tidak terjadi permintaan login berulang dalam waktu kurang dari 1 jam maupun *polling* agresif.
* **Audit Kerentanan Dependensi:** Seluruh pustaka Python pada `backend/requirements.txt` telah diperiksa menggunakan **`pip-audit`** tanpa ditemukan kerentanan kritis (*0 known vulnerabilities*).

---

## 🤖 Pengungkapan Penggunaan Asisten Kecerdasan Artifisial (AI)

Sesuai Ketentuan Teknis Bagian 9 MAGMA API Hackathon 2026, tim mengungkapkan penggunaan asisten AI selama proses pengembangan:

* **Asisten AI yang Digunakan:** Google Gemini.
* **Kegunaan:** Membantu perancangan arsitektur komunikasi REST API antara frontend dan backend FastAPI (termasuk mekanisme *token caching* 1 jam dan penanganan `Retry-After`), penulisan modul penyimpanan lokal *offline-first* (`offline_guard.js`), konfigurasi izin geolokasi pada WebView Android `.NET MAUI` (`MainPage.xaml.cs` & `MainApplication.cs`), serta penyusunan dokumentasi teknis.
* Seluruh logika bisnis, integrasi geospasial, desain antarmuka, pengujian lapangan, dan validasi akhir kode sumber telah ditinjau, diuji, dan dipertanggungjawabkan sepenuhnya oleh anggota tim.

---

## 👥 Tim Pengembang — The Blackest Anomaly V2

**Program Studi Teknik Informatika — Fakultas Teknik dan Teknologi Kemaritiman (FTTK)**

**Universitas Maritim Raja Ali Haji (UMRAH)**

* **Arya Dwi Putra Handika** (`2501020086`)
* **Adey Devana** (`2501020082`)
* **Rizqi Wijaya** (`2501020093`)
* **Oza Fahrurozi** (`2501020084`)

```

