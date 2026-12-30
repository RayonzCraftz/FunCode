# FunCode — Belajar Coding HTML & CSS untuk Anak

FunCode adalah platform pembelajaran coding interaktif berbahasa Indonesia yang dirancang khusus untuk anak-anak. Dengan pemandu karakter 3D (**Raffa** dan **Fania**), animasi yang tersinkronisasi dengan narasi suara, serta papan praktik *live preview*, anak-anak dapat belajar dasar-dasar **HTML** dan **CSS** dengan cara yang seru dan mudah dipahami.

---

## Fitur Utama

- **Pemilihan Karakter Pemandu 3D**: Karakter Raffa dan Fania dirender secara langsung di browser menggunakan **Three.js**.
- **Peta Level & Progres Tersimpan**: Pilihan karakter, jalur belajar (HTML / CSS), status level, dan jumlah bintang tersimpan otomatis di `localStorage` browser tanpa perlu login atau database eksternal.
- **Tonton Animasi Tersinkronisasi**: Penjelasan materi dengan narasi suara yang tersinkronisasi secara *real-time* bersama teks ucapan, *highlight* kode, dan ilustrasi visual.
- **Praktik Coding Langsung (*Live Preview*)**: Editor kode dengan pewarnaan sintaks, pengecekan tag/properti otomatis, dan tampilan hasil langsung di jendela peramban mini.
- **Animasi & Scroll Halus**: Transisi halaman menggunakan **GSAP** dan *smooth scrolling* menggunakan **Lenis**.

---

## Teknologi & Library yang Digunakan

- **Vite** (`vite`) — *Build tool* dan *dev server* lokal.
- **Three.js** (`three`) — Rendering karakter 3D interaktif Raffa & Fania.
- **GSAP** (`gsap`) — Animasi masuk dan transisi elemen antarmuka.
- **Lenis** (`lenis`) — Pengalaman *smooth scroll* yang halus.
- **HTML5, CSS3, dan JavaScript (ES Modules)** — Struktur, gaya visual, logika evaluasi kode, dan pemutar audio narasi.

---

## Cara Menjalankan Proyek di Komputer (Lokal)

### 1. Prasyarat
Pastikan sudah menginstal **Node.js** (versi 18 atau lebih baru disarankan). Cek di terminal dengan:
```bash
node -v
```

### 2. Clone atau Unduh Proyek
Masuk ke folder proyek di terminal:
```bash
cd FunCode
```

### 3. Instal Dependensi
Install semua library yang dibutuhkan (`three`, `gsap`, `lenis`, `vite`):

- **Windows (PowerShell)**:
  ```powershell
  npm.cmd install
  ```
- **Windows (CMD / Git Bash) atau macOS / Linux**:
  ```bash
  npm install
  ```

> **Catatan Windows PowerShell:** Jika muncul error `running scripts is disabled on this system`, selalu gunakan `npm.cmd` (bukan `npm`).

### 4. Jalankan Server Pengembangan (*Development*)
- **Windows (PowerShell)**:
  ```powershell
  npm.cmd run dev
  ```
- **CMD / Git Bash / macOS / Linux**:
  ```bash
  npm run dev
  ```

Setelah berjalan, buka alamat yang muncul di terminal (biasanya `http://localhost:5173`) melalui browser.

### 5. Build untuk Produksi (*Production*)
Untuk menggabungkan dan mengoptimalkan seluruh kode ke folder `dist/`:
```powershell
npm.cmd run build
```
Untuk melihat pratinjau hasil *build* produksi secara lokal:
```powershell
npm.cmd run preview
```

---

## Struktur Folder Proyek

```text
FunCode/
├── index.html                  # Halaman pengarah awal
├── package.json                # Daftar dependensi & skrip Vite
├── vite.config.js              # Konfigurasi multi-page Vite
├── code/
│   ├── beranda/
│   │   └── index-beranda.html  # Halaman beranda (pilih karakter & jalur)
│   └── level/
│       ├── level.html          # Peta petualangan & progres level
│       ├── html-1/             # Animasi & praktik HTML Level 1
│       ├── html-2/             # Animasi & praktik HTML Level 2
│       ├── html-3/             # Animasi & praktik HTML Level 3
│       └── css-1/              # Animasi & praktik CSS Level 1
├── css/
│   ├── style-beranda.css
│   ├── style-level.css
│   ├── style-praktik.css
│   └── style-animasi.css
├── js/
│   ├── beranda.js              # Logika halaman beranda
│   ├── level.js                # Logika peta level & progres
│   ├── animasi.js              # Mesin pemutar animasi & sinkronisasi audio
│   ├── praktik.js              # Mesin editor kode & pengecekan jawaban
│   ├── karakter3d.js           # Model 3D Raffa & Fania (Three.js)
│   ├── Saving-Selection.js     # Penyimpanan pilihan & progres (localStorage)
│   ├── suara-efek.js           # Efek suara interaksi
│   ├── motion.js               # Animasi masuk halaman (GSAP)
│   └── scroll-halus.js         # Smooth scroll (Lenis)
└── public/
    ├── assets/audio/           # File audio narasi (MP3)
    └── js/awal.js              # Skrip inisialisasi awal halaman
```

---

## Catatan Upload ke GitHub

Jangan mengunggah folder `node_modules/` dan `dist/` ke repository GitHub karena ukurannya besar dan bisa dibuat ulang secara otomatis lewat `npm.cmd install` dan `npm.cmd run build`. Pastikan keduanya sudah tercantum di dalam file `.gitignore`.
