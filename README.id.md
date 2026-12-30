# Persona 5 Royal — Tema Spicetify

[English](README.md) · **Bahasa Indonesia**

Tema penggemar **Spicetify** orisinal yang terinspirasi *Persona 5 Royal*: merah, hitam tinta, putih gading, dan sentuhan emas, dengan bidang potongan kertas, Kalender Phantom, serta penanda yang berpindah saat lagu berganti.

> Tema ini adalah implementasi orisinal yang dibuat dari nol. Inspirasinya datang dari [mfayaadh/spicetify-persona](https://github.com/mfayaadh/spicetify-persona) (tema Persona 4 Golden), tetapi **tidak ada kode maupun aset dari repositori tersebut yang disalin**. Repositori itu tidak memiliki berkas lisensi, jadi semuanya ditulis ulang dan seluruh wallpaper dibuat sendiri. Lihat [Kredit & lisensi](#kredit--lisensi).

![Pratinjau tema Persona 5 Royal](preview.png)

*Pratinjau ini memakai antarmuka tiruan, daftar putar dan album fiktif, serta sampul lanskap orisinal. Ini bukan tangkapan layar Spotify. Tema tidak mengganti sampul albummu.*

## Yang baru di v1.4.0

- **Daftar putar dan album seperti panel komik:** judul besar, bidang merah bersobek, dan ilustrasi orisinal tangan yang menyodorkan kartu tantangan. Sampul album diberi bingkai lebih besar tanpa dipotong, diwarnai ulang, atau diganti. Ilustrasinya disembunyikan kalau panel terlalu sempit.
- **Aksen ala Royal dan pustaka yang lebih rapi:** warna emas menandai kalender, catatan pembaruan, dan kontrol pustaka. Judul dan tombol di bagian atas pustaka tetap sejajar di bidang hitam; kolom pencarian dan bingkai pemutar tetap putih gading. Wallpaper mempertahankan bidang diagonal besar.
- **Judul lebih mudah dibaca:** judul pendek disusun dari potongan kertas per kata dengan satu aksen merah. Baris lagu aktif tampil hitam di atas merah dan berubah jadi putih gading saat disorot.
- **Baton Pass dan Showtime:** penanda mengikuti lagu yang diputar. Di panel Now Playing, dua artis mendapat ruang yang sama. Banner lagu, nama artis ganda, dan percikan klik dihapus.

## Fitur

- **Kalender Phantom di top bar** — tanggal, hari, waktu (LATE NIGHT sampai EVENING), dan fase bulan. Klik kalender untuk memutar wallpaper. Di jendela sempit, label menyusut otomatis; di bawah 860 px kalender disembunyikan agar top bar tidak penuh.
- **Tiga wallpaper SVG orisinal** yang berfungsi offline:
  - **Shibuya Scramble** (`p5-bg-shibuya.svg`) — siluet kota merah dan hitam dengan garis penyeberangan putih gading.
  - **Velvet Blue** (`p5-bg-velvet.svg`) — biru gelap, hitam, dan crimson.
  - **Calling Card** (`p5-bg-heist.svg`) — kolase kertas, merah, dan hitam.
- **Menu profil → Persona 5 Royal** — pilih wallpaper, nyalakan/matikan **Background off**, **Baton Pass**, **Angular frame**, **Album colors**, dan **Comfort mode**, serta buka **What's new**. Semua pilihan disimpan.
- **Judul potongan kertas** — judul rak yang pendek (maksimal empat kata dan 28 karakter) dibagi menjadi potongan miring per kata. Kata-katanya muncul berurutan dengan jeda 42 ms. Judul panjang tetap polos, pembaca layar tetap membaca judul aslinya, dan Comfort mode atau pengurangan gerak mengembalikan judul polos yang langsung terlihat utuh.
- **Dari pustaka ke daftar putar** - takik putih gading menandai pilihan. Saat daftar putar baru terbuka, garis pendek bergerak selama 240 ms lalu berhenti di bawah judul. Sampul memotong bidang merah besar. Judul panjang atau beraksara non-Latin tetap utuh, tegak, dan bisa tampil dalam beberapa baris. Garis aksi membingkai deretan tombol, dan judul kartu di rak Beranda yang didukung tampil di atas potongan kertas.
- **Baton Pass** - saat Spotify mengonfirmasi lagu berbeda, garis kertas menyapu tepi atas pemutar selama 440 ms, bahkan saat daftar lagu tidak terlihat. Penanda putih gading juga bergerak ke baris lagu bila bisa ditemukan. Memilih baris, menjeda lagu, atau menekan Play tanpa pergantian lagu tidak memicunya. Kontrol dan baris tetap di tempat; Comfort mode dan pengurangan gerak mematikan animasinya.
- **Showtime** - di panel Now Playing yang terbuka, dua tautan artis berbeda tampil di atas potongan kertas berlawanan arah dengan lebar yang sama. Tautan dan fokus keyboard tetap berfungsi. Kredit yang tidak jelas, jumlah artis lain, atau nama yang tidak muat tetap memakai tampilan biasa.
- **Pemutar dan kalender** - judul dan nama artis masing-masing tampil sekali, dengan sampul berbingkai dan kontrol persegi. Tepi putih gading menonjol di atas lapisan merah, jadi efek 3D tetap terlihat saat pemutar diam. Kartu berkilau saat disorot. Kalender hanya menyentak saat tanggal atau bagian hari berubah.
- **Cut-in rahasia** — ketik `p5` di luar kolom teks (tanpa Ctrl/Alt/Meta) untuk menghantamkan pita miring **TIME TO STEAL / TAKE YOUR HEART** melintasi layar. Mengetik di kotak pencarian, input, textarea, select, atau kolom yang bisa diedit tidak pernah memicunya, dan cut-in tetap mati saat mode Comfort atau pengurangan gerak aktif.
- **Album colors (opsional)** — warna aksen mengikuti sampul lagu lewat `Spicetify.colorExtractor` (dengan cadangan GraphQL). Warna yang terlalu gelap atau abu-abu diterangkan/diabaikan supaya ikon di atasnya tetap terbaca; aksen yang diterangkan juga dipakai untuk teks aksen kecil lewat nada hover yang lebih terang, dan jika ekstraksi gagal aksen kembali ke crimson.
- **Palet Style Guide dan kontras** — warna dasar crimson adalah `#E52823` dari *Persona 5* Style Guide 2016, disinkronkan di `color.ini`, `theme.js`, `user.css`, semua wallpaper, dan kursor bintang. Teks aksen kecil di permukaan gelap memakai merah lebih terang `#FF2B3A` (minimal 4,5:1), teks di blok crimson memakai hitam, teks merah di atas kertas memakai crimson gelap `#A81A18` (6,49:1), dan judul lagu aktif dan ikon pemutarnya memakai hitam di atas crimson.
- **Detail P5 di seluruh UI** — kartu album dengan sudut terpotong dan garis crimson, chip filter kotak, baris lagu yang berubah menjadi kertas gading saat hover, sidebar dengan potongan putih gading dan kursor bintang saat disorot, menu konteks yang langsung terbuka tanpa animasi masuk, notifikasi, tombol play bersudut, progress bar, header entity, dan panel Now Playing. **Kontrol pemutar** disetel untuk markup Spotify asli: ubin play/pause tetap kotak crimson (tanpa lingkaran putih di dalamnya), sebelumnya/berikutnya tetap berwarna kertas, shuffle/repeat tetap terbaca saat nonaktif dan berubah merah terang dengan garis kecil saat aktif, kontrol tambahan memakai satu warna yang terbaca, dan tombol sekunder memakai latar hover kotak dengan efek tekan alih-alih latar ikon bulat khas Spotify. **Chip filter** juga kotak karena alasan yang sama: Spotify melukis isi chip pada lapisan pill bulat di dalam tombol dan menyelipkan sub-chip (seperti **Following** di bawah **Podcasts**) ke bawah chip induknya dengan margin negatif plus topeng gradien. Lapisan pill dalam dibersihkan, tumpang-tindih dan gradiennya dihapus, dan status terpilih dibaca dari ARIA atau kelas selected, sehingga chip induk dan sub-chip duduk berdampingan sebagai ubin kotak yang berdiri sendiri tanpa bidang menyatu atau gradien setengah terwarnai.
- **Bulan purnama** - saat purnama pukul 00.00-00.59, kalender berubah keemasan tanpa menutupi layar.
- **Pengurangan gerak** - perubahan `prefers-reduced-motion` langsung menghentikan animasi garis pemandu, Baton Pass, kilau kartu, sentakan kalender, dan cut-in. Penanda statis tetap terlihat.
- **Teks Inggris dan Indonesia** — tooltip/label ARIA kalender serta catatan rilis mengikuti bahasa antarmuka Spotify (`en` atau `id`); label menunya sendiri tetap berbahasa Inggris.
- **Palet cadangan di `theme.js`** — tema tetap berwarna benar meskipun skema warna Spicetify gagal dimuat; palet cadangannya disinkronkan dengan `color.ini` dan token di `user.css`.

## Riset desain

Lihat [riset visual](docs/research/persona5-ui-research.id.md) dan [riset interaksi Royal](docs/research/royal-interaksi.id.md). Baton Pass dan Showtime adalah tafsir orisinal, bukan aset gim. Emas `#FFC761` adalah aksen buatan tema ini.

## Tangkapan layar

| Velvet Blue | Calling Card |
| --- | --- |
| ![Wallpaper Velvet Blue](docs/screenshots/velvet-blue.png) | ![Wallpaper Calling Card](docs/screenshots/calling-card.png) |

| Cut-in rahasia | Dialog What's new |
| --- | --- |
| ![Cut-in rahasia](docs/screenshots/secret-cut-in.png) | ![Dialog What's new](docs/screenshots/whats-new.png) |

| Mode Comfort |
| --- |
| ![Mode Comfort dengan judul tegak dan teks sekunder lebih terang](docs/screenshots/comfort-mode.png) |

[Pratinjau Beranda](docs/screenshots/home.png) | [Pratinjau Album](docs/screenshots/album.png) | [Jendela 880 x 700](docs/screenshots/compact.png) | [Jendela 720 x 450](docs/screenshots/tiny.png)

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
- **Menu profil (avatar) → Persona 5 Royal**:
  - `Shibuya Scramble`, `Velvet Blue`, `Calling Card` — pilih wallpaper.
  - `Background off` — matikan wallpaper, panel kembali gelap polos.
  - `Baton Pass` - nyalakan atau matikan animasi perpindahan penanda. Pengaturan `persona5:transition` tetap berlaku.
  - `Angular frame` — nyalakan/matikan sudut miring, kartu terpotong, dan kalender miring.
  - `Album colors` — aksen mengikuti warna sampul lagu yang sedang diputar.
  - `Comfort mode` - tampilan daftar putar dan album lebih tenang tanpa ilustrasi kartu tantangan, judul tegak, teks sekunder lebih terang, kredit artis biasa, dan tanpa animasi dekoratif.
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
- **Aksen emas ala Royal** (`--p5-royal-gold`, `#FFC761`) dipakai untuk label dan detail kecil. Ini pilihan desain tema, bukan sampel warna gim, dan tidak ikut berubah saat **Album colors** aktif.
- **Gerak dan tipografi** - `--p5-snap` mengatur durasi sorotan dan `--p5-arrival` mengatur garis masuk daftar putar. `--p5-font-display`, `--p5-font-condensed`, dan `--p5-font-body` mengatur judul, label, dan teks isi.
- **Menambah wallpaper**: taruh SVG baru di `Persona5/assets/`, tambahkan `body.p5-wall-namabaru { --p5-bg-image: url("p5-bg-namabaru.svg"); }` di `user.css`, lalu daftarkan `{ key: "namabaru", label: "Nama Baru" }` di array `WALLPAPERS` pada `theme.js`. Ikon dan kelas `p5-wall-namabaru` akan mengikuti otomatis.
- **Ukuran pemutar** - lihat `.Root__now-playing-bar` dan `.main-nowPlayingBar-container` di `user.css`.

## Pemecahan masalah

- **Wallpaper tidak muncul (latar belakang hitam polos).** Pastikan `overwrite_assets` bernilai `1` (`spicetify config overwrite_assets 1`), lalu jalankan `spicetify apply`. Cek juga bahwa `p5-bg-shibuya.svg`, `p5-bg-velvet.svg`, dan `p5-bg-heist.svg` ada di folder `xpui` Spotify.
- **Font terlihat seperti Impact/Arial.** Google Fonts tidak termuat (offline atau diblokir). Tema tetap berfungsi dengan font cadangan; tidak ada yang rusak.
- **Tema tidak berubah setelah `spicetify apply`.** Tutup Spotify sepenuhnya, pastikan yang terpasang adalah versi dari spotify.com, lalu jalankan `spicetify backup apply`. Setelah pembaruan Spotify, jalankan `spicetify backup apply` lagi.
- **`spicetify apply` gagal di Windows.** Pastikan Spotify tidak sedang berjalan, lalu ulangi `spicetify backup apply` dari PowerShell biasa (bukan Administrator).
- **Di Linux `apply` gagal karena izin.** Beri akses tulis ke folder instalasi Spotify, misalnya `sudo chmod a+wr /opt/spotify && sudo chmod a+wr -R /opt/spotify/Apps`.
- **Menu Persona 5 Royal tidak muncul di profil.** Pastikan `theme.js` termuat (`inject_theme_js = 1`), lalu mulai ulang Spotify.
- **Tidak semua judul memakai potongan kertas.** Hanya judul pendek berteks polos (maksimal empat kata dan 28 karakter) yang dihias; judul panjang, nomor versi, dan judul dengan tautan atau tombol tetap polos. Mode Comfort dan pengurangan gerak juga mengembalikan judul polos.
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
│   ├── theme.js              # kalender, menu, daftar putar, Baton Pass, Showtime, warna album, Comfort mode
│   └── assets/
│       ├── p5-bg-shibuya.svg
│       ├── p5-bg-velvet.svg
│       ├── p5-bg-heist.svg
│       └── p5-deal.svg        # ilustrasi kartu tantangan orisinal
├── docs/
│   ├── screenshots/          # render pratinjau
│   ├── preview/covers/       # sampul tambahan khusus pratinjau
│   └── research/persona5-ui-research.id.md  # laporan riset desain
├── install.ps1               # pemasang Windows
├── install.sh                # pemasang Linux / macOS
├── preview.png               # gambar pratinjau utama
├── LICENSE
└── README.md
```

## Catatan verifikasi

Yang sudah diverifikasi saat pengembangan:

- `node --check Persona5/theme.js`, validasi XML tiga wallpaper dan empat sampul pratinjau, serta pemeriksaan sintaks pemasang.
- Chromium headless dengan Spicetify tiruan: 93 pemeriksaan regresi dan 69 pemeriksaan terfokus lulus. Cakupannya termasuk sub-chip kotak dan ARIA, fokus pustaka pada 300/210/64 px, pencarian ringkas dan fokus di pemutar, perubahan pengurangan gerak, catatan rilis EN/ID, dekorasi yang tidak memotong judul panjang, data pemutaran terlambat, pergantian lagu cepat, serta kredit satu, dua, dan tiga artis.
- Antarmuka Album tiruan: 39 pemeriksaan tambahan lulus, meliputi ukuran panel, judul yang tampil utuh, tombol sampul dan tautan artis asli, Comfort mode, serta pemisahan dari efek masuk daftar putar.
- Pemasang `install.ps1` dan `install.sh` diuji memakai `spicetify` tiruan dan folder konfigurasi sementara (`-NoApply` / `--no-apply`), termasuk pencadangan konfigurasi.
- Pratinjau visual dirender dari mock layout Spotify pada 1440×900, 880×700, dan 720×450, ditambah render mode Comfort, bukan dari aplikasi Spotify asli.

Yang **belum** diverifikasi: tampilan di dalam aplikasi Spotify yang sedang berjalan dan akun Spotify sungguhan, termasuk perilaku persis markup Spotify setelah pembaruan di masa depan. Jika ada bagian yang bergeser di versimu, selektor di `user.css` bisa disesuaikan; laporkan detail versi Spotify dan Spicetify agar mudah ditelusuri.

## Kredit & lisensi

- **Inspirasi**: [mfayaadh/spicetify-persona](https://github.com/mfayaadh/spicetify-persona) oleh `mfayaadh` — tema Persona 4 Golden yang menunjukkan ide kalender, dialog player bar, kartu album, dan menu profil. Proyek tersebut tidak menyertakan berkas lisensi, sehingga proyek ini tidak menyalin kode, CSS, atau asetnya; struktur, teks, gambar, dan implementasinya ditulis serta dibuat ulang dari nol.
- **Persona 5 / Persona 5 Royal** adalah karya ATLUS / SEGA. Tema ini adalah karya penggemar yang tidak berafiliasi dengan ATLUS, SEGA, atau Spotify, dan tidak memakai karakter, logo, atau ilustrasi resmi dari gim tersebut.
- **Font**: Anton, Barlow Condensed, dan Space Grotesk dari Google Fonts, masing-masing di bawah SIL Open Font License.
- **Kode dan aset SVG tema ini**: © 2026 kontributor `spicetify-persona5`, dirilis di bawah [MIT License](LICENSE).
