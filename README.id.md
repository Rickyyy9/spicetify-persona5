# Persona 5 — Tema Spicetify

[English](README.md) · **Bahasa Indonesia**

Tema **Spicetify** orisinal bergaya *Persona 5* untuk Spotify desktop: merah crimson, hitam tinta, dan kertas gading dengan sudut miring, kartu bergaya *calling card*, kalender Phantom, dan banner **TAKE YOUR HEART**.

> Tema ini adalah implementasi orisinal yang dibuat dari nol. Inspirasinya datang dari [mfayaadh/spicetify-persona](https://github.com/mfayaadh/spicetify-persona) (tema Persona 4 Golden), tetapi **tidak ada kode maupun aset dari repositori tersebut yang disalin**. Repositori itu tidak memiliki berkas lisensi, jadi semuanya ditulis ulang dan seluruh wallpaper dibuat sendiri. Lihat [Kredit & lisensi](#kredit--lisensi).

![Pratinjau tema Persona 5](preview.png)

*Pratinjau di atas adalah render mock lokal dengan data contoh, bukan tangkapan layar akun Spotify sungguhan.*

## Fitur

- **Kalender Phantom di top bar** — tanggal, hari, waktu (LATE NIGHT sampai EVENING), dan fase bulan. Klik kalender untuk memutar wallpaper. Di jendela sempit, label menyusut otomatis; di bawah 860 px kalender disembunyikan agar top bar tidak penuh.
- **Tiga wallpaper SVG orisinal** yang berfungsi offline:
  - **Shibuya Scramble** (`p5-bg-shibuya.svg`) — kota merah/hitam dengan halftone dan bintang.
  - **Velvet Blue** (`p5-bg-velvet.svg`) — biru gelap, hitam, dan crimson.
  - **Calling Card** (`p5-bg-heist.svg`) — kolase kertas, merah, dan hitam.
- **Menu profil → Persona 5** — pilih wallpaper, nyalakan/matikan **Background off**, **Calling card transition**, **Angular frame**, **Album colors**, dan **Comfort mode**, serta buka **What's new**. Semua pilihan disimpan.
- **Judul bergaya surat tebusan** — judul rak dan halaman yang pendek (maksimal empat kata dan 28 karakter) mendapat satu huruf terbalik di dalam kotak untuk tiap kata, dengan kemiringan kecil seperti potongan kertas serta campuran potongan huruf grotesk dan serif. Saat judul pertama muncul, huruf-hurufnya berjatuhan satu per satu dengan jeda singkat 16 ms. Judul panjang tetap polos, pembaca layar mendengar teks aslinya, dan mode Comfort atau pengurangan gerak mengembalikan judul polos yang langsung terlihat penuh.
- **Garis pemandu putih** — garis diagonal putih dengan blok aksen crimson kecil melintas cepat selama 240 ms saat tampilan berganti, wallpaper diganti, banner *calling card* muncul, dan tombol play/pause ditekan. Hanya memakai `transform`/`opacity` dan tidak pernah menghalangi klik; dilewati saat mode Comfort atau pengurangan gerak aktif.
- **Player bar bergaya kotak dialog** — nama artis di *nameplate* miring di tepi atas, judul lagu diketik seperti dialog, sampul album menjadi kartu *calling card* yang sedikit miring, dan tombol kontrol berbentuk ubin.
- **Banner TAKE YOUR HEART / NOW PLAYING** setiap ganti lagu, lengkap dengan judul dan artis.
- **Gimik dan animasi kecil** — setiap klik atau ketukan kiri memunculkan bintang crimson kecil dengan tebasan putih; saat kursor diarahkan ke kartu sampul, kilau diagonal kertas/crimson menyapu gambar sampul; label waktu di kalender menyentak miring sedikit setiap menit berganti. Semuanya dilewati saat mode Comfort dan pengurangan gerak aktif.
- **Cut-in rahasia** — ketik `p5` di luar kolom teks (tanpa Ctrl/Alt/Meta) untuk menghantamkan pita miring **TIME TO STEAL / TAKE YOUR HEART** melintasi layar, disertai garis pemandu. Mengetik di kotak pencarian, input, textarea, select, atau kolom yang bisa diedit tidak pernah memicunya, dan cut-in tetap mati saat mode Comfort atau pengurangan gerak aktif.
- **Album colors (opsional)** — warna aksen mengikuti sampul lagu lewat `Spicetify.colorExtractor` (dengan cadangan GraphQL). Warna yang terlalu gelap atau abu-abu diterangkan/diabaikan supaya ikon di atasnya tetap terbaca; aksen yang diterangkan juga dipakai untuk teks aksen kecil lewat nada hover yang lebih terang, dan jika ekstraksi gagal aksen kembali ke crimson.
- **Palet Style Guide dan kontras** — warna dasar crimson adalah `#E52823` dari *Persona 5* Style Guide 2016, disinkronkan di `color.ini`, `theme.js`, `user.css`, semua wallpaper, dan kursor bintang. Teks aksen kecil di permukaan gelap memakai merah lebih terang `#FF2B3A` (minimal 4,5:1), teks di blok crimson memakai hitam, teks merah di atas kertas memakai crimson gelap `#A81A18` (6,49:1), dan judul lagu aktif tetap berwarna kertas dengan garis tulang crimson serta ikon pemutar merah terang alih-alih teks merah.
- **Detail P5 di seluruh UI** — kartu album dengan sudut terpotong dan garis crimson, chip filter kotak, baris lagu yang berubah menjadi kertas gading saat hover, sidebar dengan blok crimson dan kursor bintang saat hover, menu konteks yang langsung terbuka tanpa animasi masuk, notifikasi, tombol play bersudut, progress bar, header entity, dan panel Now Playing. **Kontrol pemutar** disetel untuk markup Spotify asli: ubin play/pause tetap kotak crimson (tanpa lingkaran putih di dalamnya), sebelumnya/berikutnya tetap berwarna kertas, shuffle/repeat tetap terbaca saat nonaktif dan berubah merah terang dengan garis kecil saat aktif, kontrol tambahan memakai satu warna yang terbaca, dan tombol sekunder memakai latar hover kotak dengan efek tekan alih-alih latar ikon bulat khas Spotify. **Chip filter** juga kotak karena alasan yang sama: Spotify melukis isi chip pada lapisan pill bulat di dalam tombol dan menyelipkan sub-chip (seperti **Following** di bawah **Podcasts**) ke bawah chip induknya dengan margin negatif plus topeng gradien. Lapisan pill dalam dibersihkan, tumpang-tindih dan gradiennya dihapus, dan status terpilih dibaca dari ARIA atau kelas selected, sehingga chip induk dan sub-chip duduk berdampingan sebagai ubin kotak yang berdiri sendiri tanpa bidang menyatu atau gradien setengah terwarnai.
- **Easter egg bulan purnama** — saat bulan purnama tepat pukul 00.xx, muncul overlay bintang raksasa dan tulisan **FULL MOON**.
- **Menghormati `prefers-reduced-motion`** — banner, garis pemandu, efek ketik, percikan klik, kilau kartu, sentakan kalender, cut-in rahasia, rentetan huruf surat tebusan, dan animasi besar dimatikan otomatis, termasuk saat preferensi OS berubah ketika Spotify sedang terbuka.
- **Teks Inggris dan Indonesia** — tooltip/label ARIA kalender serta catatan rilis mengikuti bahasa antarmuka Spotify (`en` atau `id`); label menunya sendiri tetap berbahasa Inggris.
- **Palet cadangan di `theme.js`** — tema tetap berwarna benar meskipun skema warna Spicetify gagal dimuat; palet cadangannya disinkronkan dengan `color.ini` dan token di `user.css`.

## Riset desain

Palet, peran tipografi, judul surat tebusan, garis pemandu, dan mode Comfort berpijak pada laporan riset bersumber (dalam bahasa Indonesia): [Tata bahasa visual UI Persona 5 dan penerapannya pada tema Spicetify](docs/research/persona5-ui-research.id.md). Laporan itu memuat label bukti, perhitungan kontras, dan audit sebelum implementasi; tema ini mewujudkan item P0 dan P1 laporannya ditambah mode Comfort ringkas.

## Tangkapan layar

| Velvet Blue | Calling Card |
| --- | --- |
| ![Wallpaper Velvet Blue](docs/screenshots/velvet-blue.png) | ![Wallpaper Calling Card](docs/screenshots/calling-card.png) |

| Banner TAKE YOUR HEART | Dialog What's new |
| --- | --- |
| ![Banner TAKE YOUR HEART](docs/screenshots/take-your-heart.png) | ![Dialog What's new](docs/screenshots/whats-new.png) |

| Mode Comfort |
| --- |
| ![Mode Comfort dengan judul tegak dan teks sekunder lebih terang](docs/screenshots/comfort-mode.png) |

## Persyaratan

- **Spotify desktop** dari [spotify.com](https://www.spotify.com/download/) — versi Microsoft Store tidak bisa ditambal. Tema dikembangkan sambil mencocokkan selektor dengan Spotify `1.3.14.3042` di Windows.
- **Spicetify** 2.x (di mesin pengembang: `2.46.7`). Instalasi Spicetify ada di [spicetify.app](https://spicetify.app).
- Koneksi internet untuk memuat Google Fonts (Anton, Barlow Condensed, Space Grotesk). Tanpa internet, tema tetap memakai font cadangan (Impact, Arial Narrow, Segoe UI).
- Tema ini **hanya untuk instalasi lokal** dan belum dipublikasikan ke Spicetify Marketplace.

## Instalasi

Tutup Spotify sebelum menjalankan pemasang jika kamu ingin proses `apply` berjalan mulus. Skrip pemasang akan mencadangkan konfigurasi Spicetify lebih dulu dan mencetak perintah untuk kembali ke tema sebelumnya.

### Windows (PowerShell)

Jalankan dari folder `spicetify-persona5`:

```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

Atau, jika hanya ingin menyalin dan mengatur konfigurasi tanpa menyentuh Spotify:

```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1 -NoApply
```

Yang dilakukan `install.ps1`:

1. Mencari `spicetify` (di PATH atau `%LOCALAPPDATA%\spicetify\spicetify.exe`).
2. Mencadangkan konfigurasi ke `config-xpui.persona5-backup-<tanggal>.ini` di folder konfigurasi Spicetify.
3. Menyalin folder `Persona5` ke `<folder konfigurasi>\Themes\Persona5`.
4. Mengatur `current_theme = Persona5`, `color_scheme = phantom`, `inject_css = 1`, `replace_colors = 1`, `overwrite_assets = 1`, dan `inject_theme_js = 1`.
5. Menjalankan `spicetify apply`, lalu mencoba `spicetify backup apply` bila gagal.

> `overwrite_assets = 1` wajib aktif. Spicetify menyalin isi `Persona5/assets/` ke folder `xpui` supaya `url("p5-bg-shibuya.svg")` di `user.css` menemukan berkasnya.

### Linux / macOS

```bash
chmod +x install.sh
./install.sh
```

Tanpa `apply`:

```bash
./install.sh --no-apply
```

Skrip memakai `spicetify -c` untuk menemukan folder konfigurasi, jadi lokasinya bisa berbeda antar distribusi. Di macOS, pastikan Spotify dan Spicetify sudah terpasang lebih dulu.

### Instalasi manual

1. Cari lokasi konfigurasi dengan `spicetify -c`, lalu salin folder tema ke subfolder `Themes` di sebelah berkas itu:
   - Windows: `%APPDATA%\spicetify\Themes\Persona5`
   - Linux: biasanya `~/.config/spicetify/Themes/Persona5`
   - macOS: gunakan folder yang ditunjukkan `spicetify -c` (biasanya di bawah `~/.config/spicetify/`)
2. Atur konfigurasi:

   ```bash
   spicetify config current_theme Persona5 color_scheme phantom
   spicetify config inject_css 1 replace_colors 1 overwrite_assets 1 inject_theme_js 1
   spicetify backup apply
   ```

   Pada pemasangan berikutnya cukup `spicetify apply`.

3. Buka Spotify. Saat pertama kali dijalankan (atau setelah versi tema naik), dialog **What's new** akan muncul sekali.

## Cara pakai

- **Klik kalender Phantom** di kanan atas untuk memutar wallpaper: Shibuya → Velvet → Calling Card. Jika background sedang dimatikan, klik kalender akan menyalakannya kembali dengan wallpaper terakhir.
- **Ketik `p5`** di luar kolom teks untuk memicu cut-in rahasia **TIME TO STEAL / TAKE YOUR HEART**. Input, kotak pencarian, textarea, select, dan kolom yang bisa diedit diabaikan agar pengetikan biasa tidak pernah terganggu.
- **Menu profil (avatar) → Persona 5**:
  - `Shibuya Scramble`, `Velvet Blue`, `Calling Card` — pilih wallpaper.
  - `Background off` — matikan wallpaper, panel kembali gelap polos.
  - `Calling card transition` — nyalakan/matikan banner saat ganti lagu.
  - `Angular frame` — nyalakan/matikan sudut miring, kartu terpotong, dan kalender miring.
  - `Album colors` — aksen mengikuti warna sampul lagu yang sedang diputar.
  - `Comfort mode` — mode baca yang lebih tenang: menghentikan banner, garis pemandu, efek ketik, percikan klik, kilau kartu, sentakan kalender, cut-in rahasia, rentetan huruf surat tebusan, dan hiasan miring, serta mencerahkan teks sekunder. Palet crimson/tinta/kertas tidak berubah.
  - `What's new` — buka lagi catatan rilis.

### Kunci penyimpanan

Pilihan disimpan di `localStorage` Spotify:

| Kunci | Nilai |
| --- | --- |
| `persona5:wallpaper` | `shibuya`, `velvet`, atau `heist` |
| `persona5:bg` | `on` atau `off` |
| `persona5:transition` | `on` atau `off` |
| `persona5:angular` | `on` atau `off` |
| `persona5:album-colors` | `on` atau `off` |
| `persona5:comfort` | `on` atau `off` |
| `persona5:seen-version` | versi tema yang catatan rilisnya sudah ditutup |
| `persona5:moon-seen` | tanggal notifikasi bulan purnama terakhir |

## Kustomisasi

Semua token warna, font, dan transparansi ada di bagian atas `Persona5/user.css`:

```css
:root {
  --p5-red: #e52823;        /* crimson Style Guide 2016: isian, garis tepi, ikon */
  --p5-red-hot: #ff2b3a;    /* teks aksen kecil dan hover di permukaan gelap */
  --p5-red-deep: #a81a18;   /* teks merah di atas permukaan kertas */
  --p5-accent-text: var(--spice-button-active, #ff2b3a);
  --p5-on-accent: #000000;  /* teks kecil di atas blok crimson */
  --p5-paper: #f5efe2;
  --p5-ink: #0b0a0c;
  --p5-panel-alpha: 0.82;   /* transparansi panel di atas wallpaper */
  --p5-bg-dim: 0.5;         /* lapisan gelap di atas wallpaper */
  --p5-font-display: "Anton", Impact, "Arial Black", sans-serif;
}
```

- **Skema warna** diatur di `Persona5/color.ini` pada bagian `[phantom]`. Nilai `button`, `button-active`, `notification`, dan kawan-kawan juga dipakai sebagai aksen CSS. Jaga agar crimson dasar `E52823` tetap sama di `color.ini`, `PALETTE`/`hexToRgb` di `theme.js`, dan token di bagian atas `user.css`; `theme.js` menimpa `--spice-*` dengan palet cadangan saat tema dimuat. Untuk kontras, pakai `--p5-accent-text` (`#FF2B3A`, atau `button-active` yang diterangkan saat Album colors aktif) hanya di permukaan gelap, `--p5-red-deep` untuk teks merah di atas kertas, dan `--p5-on-accent` untuk teks kecil di atas blok crimson.
- **Token gerak dan tipografi** — `--p5-snap` (hover/seleksi), `--p5-slash` (tebasan ganti tampilan), dan `--p5-ambient` (rotasi latar lambat) mengatur durasi; keyframes gimik (rentetan surat tebusan, kilau kartu, sentakan kalender, percikan klik, cut-in rahasia) ada di bagian `12` `user.css`. `--p5-font-display`, `--p5-font-condensed`, dan `--p5-font-body` memisahkan judul dekoratif, label, serta nilai/teks isi.
- **Menambah wallpaper**: taruh SVG baru di `Persona5/assets/`, tambahkan `body.p5-wall-namabaru { --p5-bg-image: url("p5-bg-namabaru.svg"); }` di `user.css`, lalu daftarkan `{ key: "namabaru", label: "Nama Baru" }` di array `WALLPAPERS` pada `theme.js`. Ikon dan kelas `p5-wall-namabaru` akan mengikuti otomatis.
- **Menggeser posisi nameplate** atau ukuran dock pemutar: lihat bagian `10. Player bar` di `user.css` (`#p5-nameplate`, `.Root__now-playing-bar`, `.main-nowPlayingBar-container`).

## Pemecahan masalah

- **Wallpaper tidak muncul (latar belakang hitam polos).** Pastikan `overwrite_assets` bernilai `1` (`spicetify config overwrite_assets 1`), lalu jalankan `spicetify apply`. Cek juga bahwa `p5-bg-shibuya.svg`, `p5-bg-velvet.svg`, dan `p5-bg-heist.svg` ada di folder `xpui` Spotify.
- **Font terlihat seperti Impact/Arial.** Google Fonts tidak termuat (offline atau diblokir). Tema tetap berfungsi dengan font cadangan; tidak ada yang rusak.
- **Tema tidak berubah setelah `spicetify apply`.** Tutup Spotify sepenuhnya, pastikan yang terpasang adalah versi dari spotify.com, lalu jalankan `spicetify backup apply`. Setelah pembaruan Spotify, jalankan `spicetify backup apply` lagi.
- **`spicetify apply` gagal di Windows.** Pastikan Spotify tidak sedang berjalan, lalu ulangi `spicetify backup apply` dari PowerShell biasa (bukan Administrator).
- **Di Linux `apply` gagal karena izin.** Beri akses tulis ke folder instalasi Spotify, misalnya `sudo chmod a+wr /opt/spotify && sudo chmod a+wr -R /opt/spotify/Apps`.
- **Menu Persona 5 tidak muncul di profil.** Pastikan `theme.js` termuat (`inject_theme_js = 1`), lalu mulai ulang Spotify.
- **Judul surat tebusan tidak muncul di sebagian judul.** Hanya judul pendek berteks polos (maksimal empat kata dan 28 karakter) yang dihias; judul panjang, nomor versi, serta judul dengan tautan atau tombol di dalamnya dibiarkan polos. Mode Comfort dan pengurangan gerak juga mengembalikan judul polos.
- **Ingin mengembalikan pengaturan tema ke awal.** Matikan pilihan lewat menu profil, atau hapus kunci `persona5:*` lewat DevTools Spotify (`Ctrl+Shift+I`, tab Application → Local Storage).

## Menghapus atau kembali ke tema sebelumnya

Skrip pemasang mencadangkan konfigurasi lama dan mencetak perintah seperti ini di akhir proses:

```bash
spicetify config current_theme marketplace color_scheme Deep; spicetify apply
```

Ganti `marketplace` dan `Deep` dengan tema serta skema milikmu. Untuk menghapus berkas tema, hapus folder `Themes/Persona5` di folder konfigurasi Spicetify. Jika pernah muncul `config-xpui.persona5-backup-*.ini`, berkas itu bisa dipakai untuk memulihkan konfigurasi lama.

## Struktur berkas

```text
spicetify-persona5/
├── Persona5/                 # folder tema yang disalin ke Spicetify
│   ├── color.ini             # skema [phantom]
│   ├── user.css              # seluruh tampilan
│   ├── theme.js              # kalender, menu, judul surat tebusan, garis pemandu, banner, gimik, album colors, mode Comfort
│   └── assets/
│       ├── p5-bg-shibuya.svg
│       ├── p5-bg-velvet.svg
│       └── p5-bg-heist.svg
├── docs/
│   ├── screenshots/          # render pratinjau
│   └── research/persona5-ui-research.id.md  # laporan riset desain
├── install.ps1               # pemasang Windows
├── install.sh                # pemasang Linux / macOS
├── preview.png               # gambar pratinjau utama
├── LICENSE
└── README.md
```

## Catatan verifikasi

Yang sudah diverifikasi saat pengembangan:

- `node --check Persona5/theme.js`, validasi XML ketiga SVG, serta pemeriksaan kurung `user.css`.
- Harness DOM dengan `Spicetify` tiruan di Chromium headless (72 pemeriksaan): palet cadangan resmi `#E52823`, pemasangan kalender/nameplate/banner/garis pemandu, klik kalender, semua toggle menu (termasuk Comfort mode), judul surat tebusan (satu kotak per kata, label ARIA, judul panjang/versi dilewati, penggantian teks ala React, animasi jeda per huruf, dan fallback saat Comfort/reduced motion), garis pemandu pada perubahan history/hash, ganti wallpaper, banner, tombol play/pause, dan changelog, gimik (percikan klik dibuat dan dibersihkan, kilau kartu, sentakan kalender, cut-in `p5` rahasia yang mengabaikan input, serta diblokir saat Comfort/reduced motion), album colors beserta pemulihannya, ganti lagu, kontrol pemutar (ubin play kotak dengan span dalam Encore dinetralkan, state off/on shuffle dan repeat yang terbaca, warna ikon skip/kontrol tambahan, serta state hover/tekan/nonaktif), chip filter (pill dalam dinetralkan, tumpang-tindih/gradien sub-chip dihapus untuk baris induk dan Following, ubin terpilih/tidak terpilih tetap kotak, fallback ARIA dan kelas selected di dalam, hover kotak), hover sidebar dan baris lagu, perubahan `prefers-reduced-motion` secara langsung, serta teks Inggris/Indonesia termasuk dialog pertama.
- Pemasang `install.ps1` dan `install.sh` diuji memakai `spicetify` tiruan dan folder konfigurasi sementara (`-NoApply` / `--no-apply`), termasuk pencadangan konfigurasi.
- Pratinjau visual dirender dari mock layout Spotify pada 1440×900 ditambah render ringkas dan mode Comfort, bukan dari aplikasi Spotify asli.

Yang **belum** diverifikasi: tampilan di dalam aplikasi Spotify yang sedang berjalan dan akun Spotify sungguhan, termasuk perilaku persis markup Spotify setelah pembaruan di masa depan. Jika ada bagian yang bergeser di versimu, selektor di `user.css` bisa disesuaikan; laporkan detail versi Spotify dan Spicetify agar mudah ditelusuri.

## Kredit & lisensi

- **Inspirasi**: [mfayaadh/spicetify-persona](https://github.com/mfayaadh/spicetify-persona) oleh `mfayaadh` — tema Persona 4 Golden yang menunjukkan ide kalender, dialog player bar, kartu album, dan menu profil. Proyek tersebut tidak menyertakan berkas lisensi, sehingga proyek ini tidak menyalin kode, CSS, atau asetnya; struktur, teks, gambar, dan implementasinya ditulis serta dibuat ulang dari nol.
- **Persona 5** adalah karya ATLUS / SEGA. Tema ini adalah karya penggemar yang tidak berafiliasi dengan ATLUS, SEGA, atau Spotify, dan tidak memuat karakter, logo, atau seni resmi dari game.
- **Font**: Anton, Barlow Condensed, dan Space Grotesk dari Google Fonts, masing-masing di bawah SIL Open Font License.
- **Kode dan aset SVG tema ini**: © 2026 kontributor `spicetify-persona5`, dirilis di bawah [MIT License](LICENSE).
