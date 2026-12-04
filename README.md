# EUPHARIA — Educational Fantasy Adventure RPG (MVP Web App)

> **Unveiling the Adventure Behind Pharmacy** · *Where Pharmacy Meets Play*

🌐 **Live Website (GitHub Pages):** https://syifhaauliaw-coder.github.io/EUPHARIA/

Aplikasi web MVP **EUPHARIA** dibangun langsung berdasarkan PRD terstruktur (Bagian 0 s.d. 10) serta Visual Design System & Palet Warna resmi Eupharia.

## Cara Menjalankan

Tidak memerlukan instalasi Node.js atau proses build! Cukup jalankan salah satu cara berikut:

1. **Klik ganda** file `start-eupharia.bat`, atau
2. Jalankan perintah berikut di terminal dari folder proyek ini:
   ```powershell
   python -m http.server 8080
   ```
   Lalu buka `http://localhost:8080` di browser.

## Fitur MVP yang Tersedia

- **SCR-01 Landing Page**: Tema Soft Lilac & Pearl Pink, logo Eupharia, tombol Start Adventure, Continue (untuk pemain lama), How to Play, Login, Codex, Settings.
- **SCR-02 Pilihan Akses**: Mode **Guest** (tersimpan otomatis di browser + pengingat risiko) serta **Create Account / Login** dan fitur **Link Account** kapan saja tanpa kehilangan progres Guest.
- **SCR-03 Character Customization**: Live layered SVG avatar untuk seluruh 7 kategori (Gender, Skin Tone, Hair Style, Hair Color, Expression, Outfit, Accessories) sesuai Tabel 5.1, tombol Randomize, item terkunci dengan gembok & harga Eupharia Coins (saldo awal 0), serta layar Nama Pemain (maks. 20 huruf/angka) & Player ID unik.
- **SCR-04 Opening Intro (60 Detik)**: Animasi 5 scene sesuai naskah Bagian 6 (termasuk 5 kerajaan masing-masing 5 detik), auto-play hanya kunjungan pertama, tombol Skip, Pause, dan Putar Ulang dari Settings/Hub.
- **SCR-05 Main Hub (Eupharia Central)**: Navigasi penuh ke World Map, Quest Board, Inventory, Codex Library, Achievements, Profile & Wardrobe, Settings, dan Help.
- **SCR-06 World Map**: 5 Kerajaan (Apothecaria & Alchemora Unlocked; Biovale, Microterra, Veridica Locked tetapi pratinjaunya dapat dilihat) + animasi jalur cahaya emas menuju Alchemora setelah Level 1 selesai.
- **SCR-07 World Lobby & SCR-08 Level Selection**: Peta kota Apothecaria & Alchemora serta progresi Level 1–100.
- **SCR-09 Gameplay**:
  - **Top-Down 2D RPG Explorer** (WASD/Panah, D-Pad di layar, klik jalan, Mini-Map, pengikut Pip, penanda emas).
  - **Level 1 — The Patient's Puzzle (Apothecaria / Therapeutics)**: Scene 1–8, Case Notebook (3 ruangan investigasi), Puzzle A (Patient Profile), Puzzle B (Therapy Match), Puzzle C (Safety Check), Puzzle D (Monitoring Plan).
  - **Level 2 — The Incomplete Formula (Alchemora / Formulation)**: Scene 1–9, Laboratory Notebook (3 stasiun lab), Puzzle A (Excipient Identification), Puzzle B (Alchemy Lab Cauldron Mini-Game), Puzzle C (Process Sequence), Puzzle D (3-Digit Formula Lock).
- **SCR-10 – SCR-13**: Level Result dengan XP, Eupharia Coins, Story Items, Codex Fragments, Badges, Pembahasan lengkap (beserta alasan opsi lain kurang tepat), Disclaimer Edukasi, serta layar Adventure Completed.

## Pemisahan Data Konten Edukasi (untuk Ahli Materi / SME)

Seluruh konten kasus klinis, formula fiktif, opsi jawaban, hint, dan pembahasan dipisahkan dari engine kode agar mudah ditinjau dan direvisi:
- `src/data/level1Content.js` — Kasus Therapeutics Level 1 (Apothecaria)
- `src/data/level2Content.js` — Skenario Formulasi Level 2 (Alchemora)
- `src/data/catalog.js` — Katalog kustomisasi karakter & harga koin
- `src/data/worlds.js` — Metadata 5 kerajaan & level
