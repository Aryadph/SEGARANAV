Berdasarkan jawaban resmi panitia tersebut:

1. **Semua bahan boleh dijadikan satu di dalam repositori GitHub** (link aplikasi web Vercel, link video demonstrasi Google Drive, berkas APK, serta dokumentasi singkat & daftar komponen), **asal di `README.md` diberi petunjuk lokasi/tautan yang jelas di bagian paling atas** agar juri langsung menemukannya dalam hitungan detik.
2. **Di kolom pertanyaan "Demonstrasi" pada formulir pengumpulan**, kamu cukup menempelkan **URL Video Demonstrasi Google Drive** (pastikan aksesnya sudah diubah ke *"Anyone with the link / Siapa saja yang memiliki link"* agar juri tidak terkunci izin akses) beserta keterangan singkat cara mengaksesnya.

---

### 1. Teks Jawaban Siap Salin untuk Kolom "Demonstrasi" di Formulir Panitia

Salin dan tempel teks berikut ke kolom pertanyaan **Demonstrasi** pada formulir pengumpulan:

> **Video Demonstrasi Singkat Aplikasi SEGARA-NAV (±2–3 Menit):**
> `[https://drive.google.com/file/d/GANTI_DENGAN_ID_VIDEO_GOOGLE_DRIVE_KAMU/view?usp=sharing](https://drive.google.com/file/d/GANTI_DENGAN_ID_VIDEO_GOOGLE_DRIVE_KAMU/view?usp=sharing)` *(Pastikan izin akses Google Drive diset ke Publik / Siapa saja yang memiliki tautan)*
> **Akses Uji Coba Langsung (Live Web & Aplikasi Android):**
> * **Aplikasi Web Live (HTTPS):** `[https://GANTI-DENGAN-URL-VERCEL-KAMU.vercel.app](https://GANTI-DENGAN-URL-VERCEL-KAMU.vercel.app)`
> * **Repositori & Paket Instalasi Android (`.apk`):** `[https://github.com/Aryadph/SEGARANAV](https://github.com/Aryadph/SEGARANAV)` (Berkas APK siap pasang tersedia pada folder `releases/` atau pada bagian paling atas `README.md`).
> 
> 
> **Alur Demonstrasi di Dalam Video:**
> 1. **00:00 – 00:35:** Gambaran masalah keselamatan pelayaran & peluncuran aplikasi native Android **SEGARA-NAV**.
> 2. **00:35 – 01:15:** Pemantauan data aktivitas gunung api **MAGMA Indonesia (PVMBG)**, visualisasi radius KRB, sektor sebaran abu VONA, dan evaluasi otomatis status koridor pelayaran (*Aman / Waspada / Bahaya*) beserta jalur *rerouting* alternatif.
> 3. **01:15 – 01:55:** Pengujian **Simulator Skenario Erupsi** (perubahan Level I–IV, arah angin, dan jangkauan abu) serta **Simulasi Kapal Masuk Zona Bahaya (1-Klik)** yang memicu peringatan visual, sirine audio, dan getaran perangkat.
> 4. **01:55 – 02:30:** Pembuktian mode **Offline-First** (mematikan koneksi internet/data seluler di HP dan menunjukkan peta, poligon bahaya, serta pelacakan GPS satelit tetap berjalan normal menggunakan *cache* lokal).
> 
> 

---

### 2. `README.md` Final yang Sudah Dilengkapi Petunjuk Lokasi Tiap Bahan di Bagian Atas

Sesuai arahan panitia (*"Semua bahan pengumpulan bisa digabung ke dalam folder source code. Beri petunjuk lokasi letak tiap bahan tersebut di README.md"*), `README.md` di bawah ini sudah ditambahkan bagian **📌 Daftar Tautan & Lokasi Berkas Pengumpulan (Panduan Juri)** tepat di bagian paling atas, serta merapikan sintaks *markdown link* (`https://...` tanpa tanda kurung siku dobel yang salah).

*(Sebelum menyalin, simpan file `id.segaranav.app-Signed.apk` ke dalam folder `releases/` di root proyek `D:\project SegaraNav\releases\` agar juri bisa langsung mengunduh APK-nya dari GitHub).*

```markdown
# 🌋 SEGARA-NAV

**Sistem Navigasi Maritim & Peringatan Dini Bahaya Erupsi Gunung Api Berbasis Data MAGMA Indonesia (ESDM) dan GPS Satelit Offline-First**

Dikembangkan untuk **MAGMA API Hackathon 2026** — *Pusat Vulkanologi dan Mitigasi Bencana Geologi (PVMBG), Badan Geologi, Kementerian Energi dan Sumber Daya Mineral (ESDM)*.

> **Penafian (Disclaimer):** Informasi aktivitas gunung api pada aplikasi ini bersumber dari **MAGMA Indonesia, PVMBG**. Aplikasi ini merupakan purwarupa sistem pendukung keputusan navigasi maritim dan **bukan merupakan kanal peringatan resmi PVMBG / Badan Geologi / Kementerian ESDM**.

---

## 📌 Daftar Tautan & Lokasi Berkas Pengumpulan (Panduan Juri)

Seluruh komponen dan materi pendukung pengumpulan **SEGARA-NAV** terintegrasi di dalam repositori ini dengan rincian akses berikut:

| No | Bahan Pengumpulan | Lokasi / Tautan Akses | Keterangan |
| :---: | :--- | :--- | :--- |
| **1** | **Aplikasi Web Live (HTTPS)** | [Buka Aplikasi Web SEGARA-NAV](https://GANTI-DENGAN-URL-VERCEL-KAMU.vercel.app) | Deployment produksi di Vercel dengan koneksi HTTPS & integrasi backend FastAPI. |
| **2** | **Video Demonstrasi Singkat** | [Tonton Video Demo (Google Drive)](https://drive.google.com/file/d/GANTI_DENGAN_ID_VIDEO_GOOGLE_DRIVE_KAMU/view?usp=sharing) | Video panduan singkat (±2–3 menit) mencakup pemantauan MAGMA, *rerouting*, alarm bahaya, & mode *offline*. |
| **3** | **Aplikasi Native Android (`.apk`)** | `releases/id.segaranav.app-Signed.apk` | Paket instalasi Android (.NET 8 MAUI) siap pasang dengan akses GPS satelit native. |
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
   Menarik data tingkat aktivitas gunung api (Level I Normal hingga Level IV Awas), radius Kawasan Rawan Bencana (KRB), serta arah dan jangkauan sebaran kolom abu vulkanik (*Volcano Observatory Notice for Aviation* / VONA) secara aman melalui server backend dengan mekanisme *token caching*.
2. **Pemetaan Spasial & Layer Geohazard PVMBG**
   Memvisualisasikan lingkaran zona terlarang KRB, poligon sektor kipas sebaran abu sesuai arah angin, serta zona eksklusi gunung api bawah laut di atas basemap **OpenStreetMap** (dan dukungan layer WMS Geohazard publik PVMBG).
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
| **HTTPX / Requests** | `0.27.x` | Klien HTTP asinkron ke API MAGMA ESDM | `https://github.com/encode/httpx` | BSD-3-Clause License |
| **Leaflet.js** | `1.9.4` | Pustaka rendering peta interaktif sisi klien | `https://leafletjs.com` | BSD-2-Clause License |
| **OpenStreetMap & Overpass** | `ODbL` | Basemap peta maritim & data spasial pelabuhan | `https://www.openstreetmap.org` | Open Database License (ODbL) |
| **.NET 8 SDK & .NET MAUI** | `8.0` | Pembungkus aplikasi native Android (`.apk`) & izin GPS WebView | `https://github.com/dotnet/maui` | MIT License |
| **Android Platform API** | `API 34` | Izin lokasi satelit (`ACCESS_FINE_LOCATION`) & WebView native | Android SDK (Google) | Apache-2.0 / Platform SDK |

---

## 📁 Struktur Direktori

```text
SEGARANAV/
├── backend/
│   ├── main.py              # Entry point FastAPI, manajemen token MAGMA, & REST API
│   ├── geo_engine.py        # Logika geofencing maritim berbasis Shapely
│   ├── magma_client.py      # Klien API MAGMA Indonesia & dataset fallback
│   ├── requirements.txt     # Daftar dependensi Python
│   └── vercel.json          # Konfigurasi deployment serverless HTTPS di Vercel
├── frontend/
│   ├── index.html           # Antarmuka utama peta maritim, atribusi PVMBG, & simulator
│   ├── style.css            # Styling tema maritim responsif (Desktop & Mobile)
│   ├── script.js            # Logika peta Leaflet, GPS, evaluasi rute, & API client
│   ├── offline_guard.js     # Manajemen cache offline-first & alarm sirine/getar
│   └── SegaraNav.png        # Identitas visual radar kompas SEGARA-NAV
├── mobile/
│   ├── Platforms/Android/   # Konfigurasi AndroidManifest.xml & GeoWebChromeClient GPS
│   ├── Resources/           # Ikon aplikasi, Splash Screen, & aset wwwroot Android
│   └── SegaraNavMaui.csproj # Konfigurasi proyek .NET 8 MAUI Android
├── releases/
│   └── id.segaranav.app-Signed.apk  # Paket instalasi aplikasi Android siap uji
├── .env.example             # Template konfigurasi environment variable (tanpa kredensial)
├── .gitignore               # Perlindungan kredensial (.env) dan artefak build
└── README.md                # Dokumentasi utama & panduan lokasi berkas untuk juri

```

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
MAGMA_API_URL=[https://api-magma.esdm.go.id/v1](https://api-magma.esdm.go.id/v1)
MAGMA_APP_ID=masukkan_app_id_panitia
MAGMA_SECRET_KEY=masukkan_secret_key_panitia
USE_MOCK_DATA=false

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

Pastikan aset `frontend/` telah disinkronkan ke `mobile/Resources/Raw/wwwroot/`, lalu kompilasi APK rilis menggunakan .NET 8 SDK:

```powershell
Copy-Item -Path "frontend\*" -Destination "mobile\Resources\Raw\wwwroot\" -Recurse -Force
dotnet publish mobile\SegaraNavMaui.csproj -f net8.0-android -c Release -p:AndroidPackageFormat=apk -p:AcceptAndroidSDKLicenses=true

```

Berkas instalasi akan dihasilkan di `mobile/bin/Release/net8.0-android/publish/id.segaranav.app-Signed.apk`.

---

## 🔒 Keamanan & Kepatuhan Teknis

* **Perlindungan Kredensial & Batas Token:** `MAGMA_APP_ID` dan `MAGMA_SECRET_KEY` disimpan eksklusif pada *Environment Variables* server (Vercel) melalui koneksi **HTTPS**. Backend menerapkan penyimpanan sementara (*caching*) untuk *Bearer Token* sehingga permintaan autentikasi tidak melebihi batas maksimal 1 kali per jam dan tidak ada *polling* agresif.
* **Audit Kerentanan Dependensi:** Seluruh pustaka Python pada `backend/requirements.txt` telah diperiksa menggunakan **`pip-audit`** tanpa ditemukan kerentanan kritis (*0 known vulnerabilities*).

---

## 🤖 Pengungkapan Penggunaan Asisten Kecerdasan Artifisial (AI)

Sesuai Ketentuan Teknis Bagian 9 MAGMA API Hackathon 2026, tim mengungkapkan penggunaan asisten AI selama proses pengembangan:

* **Asisten AI yang Digunakan:** Google Gemini.
* **Kegunaan:** Membantu perancangan arsitektur komunikasi REST API antara frontend dan backend FastAPI, penulisan modul penyimpanan lokal *offline-first* (`offline_guard.js`), konfigurasi izin geolokasi pada WebView Android `.NET MAUI` (`MainActivity.cs`), serta penyusunan dokumentasi teknis.
* Seluruh logika bisnis, integrasi geospasial, desain antarmuka, pengujian lapangan, dan validasi akhir kode sumber telah ditinjau, diuji, dan dipertanggungjawabkan sepenuhnya oleh anggota tim.

---

## 👥 Tim Pengembang — The Blackest Anomaly V2

**Program Studi Teknik Informatika — Fakultas Teknik dan Teknologi Kemaritiman (FTTK)**

**Universitas Maritim Raja Ali Haji (UMRAH)**

* **Arya Dwiputra Handika** (`2501020086`)
* **Adey Devana** (`2501020082`)
* **Rizqi Wijaya** (`2501020093`)
* **Oza Fahrurozi** (`2501020084`)

```

---