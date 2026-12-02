# Jery Andika – Portfolio & CV

Website portofolio modern dan responsif untuk **Jery Andika**, dilengkapi panel CMS bawaan (`admin.html`), dukungan dwibahasa (ID / EN), mode gelap & terang, serta deployment otomatis ke GitHub Pages.

---

## Fitur Utama

- **Desain Eksekutif Modern**: Palet Deep Navy (`#0B192C`), Slate Blue (`#1E3E62`), dan Champagne Gold (`#C6A15B`) dengan tipografi *Plus Jakarta Sans*.
- **Dual Language Support (ID / EN)**: Pengalihan bahasa instan antara Bahasa Indonesia dan English tanpa reload halaman.
- **Dark & Light Theme**: Toggle mode gelap dan terang dengan penyimpanan preferensi di `localStorage`.
- **Logo & Branding Management**: Mendukung badge inisial (`JA`) atau unggah logo kustom melalui Admin Panel.
- **Built-in Admin CMS Panel (`admin.html`)**: Kelola seluruh teks, pendidikan, pengalaman, proyek, sertifikat, galeri, foto, CV PDF, dan kontak langsung dari browser saat menjalankan server lokal.
- **Responsif & Ringan**: Menggunakan Lucide Icons dan CSS3 native tanpa framework berat.

---

## Struktur Direktori

```text
jery-andika-portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages CI/CD Deployment
├── assets/
│   ├── css/
│   │   └── style.css           # Desain modern, tema dark/light & animasi
│   ├── js/
│   │   └── script.js           # Logika interaktif, kamus i18n & dynamic sync
│   ├── img/                    # Foto profil, dokumentasi, dan placeholder SVG
│   ├── docs/                   # Dokumen CV PDF yang diunggah via Admin Panel
│   └── data.json               # Sumber data portofolio terstruktur (CMS)
├── index.html                  # Halaman utama portofolio
├── admin.html                  # Panel administrasi CMS
├── dev-server.js               # Server lokal Node.js dengan Live-Reload
├── package.json                # Konfigurasi npm scripts
├── .gitignore
└── README.md
```

---

## Menjalankan Secara Lokal

1. Jalankan Development Server:
   ```bash
   npm run dev
   ```
2. Buka di browser:
   - Portofolio: `http://localhost:3000`
   - Panel Admin: `http://localhost:3000/admin.html`

Gunakan Panel Admin saat server lokal berjalan untuk mengunggah foto profil, dokumen CV PDF, dan melengkapi seluruh data portofolio ke `assets/data.json`.

---

## Deploy ke GitHub Pages

Proyek ini sudah dilengkapi workflow **GitHub Actions** (`.github/workflows/deploy.yml`).

1. Push repository ke GitHub (`main` branch).
2. Di repository GitHub, buka **Settings** > **Pages**.
3. Pada **Build and deployment** > **Source**, pilih **GitHub Actions**.
4. Website portofolio akan otomatis terbit setelah setiap `git push`.
