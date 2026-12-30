# Persona 5 Royal: apa yang berubah ketika pendengar memilih sesuatu?

**Putusan desain:** uji satu alur utuh, dari memilih playlist sampai memutar lagu berikutnya. Pertahankan keberanian komposisi menu, tetapi pindahkan pusat perhatian mengikuti tindakan pendengar. Ini rancangan untuk prototipe, bukan daftar fitur yang sudah dipasang.

## Kenapa pratinjau sekarang menipu mata

Di [pratinjau](../../preview.png), poster merah besar, sampul hati, judul lagu, dan nama artis semuanya bercerita tentang Phantom Thieves. Poster dan sampul itu hanya ada di mock. Jika diganti dengan foto band dan judul panjang, yang tersisa terutama kotak hitam, garis merah, dan huruf kapital. Bahkan di mock, nama artis muncul dua kali berdampingan di pemutar bawah. Pengulangan ini menghabiskan ruang tanpa memberi informasi baru.

Masalah kedua adalah urutan perhatian. Di [theme.js](../../Persona5/theme.js), `showBanner()` memanggil `playSlash()` dan `updateDialog()` menggerakkan label artis serta memotong tampilan seluruh blok informasi lagu. Saat pergantian lagu lewat jalur event, keempatnya bisa berjalan bersamaan. Sementara itu, `spawnSpark()` merespons tekanan pointer bahkan di ruang kosong. Efek yang sama bisa berarti navigasi, ganti wallpaper, atau sekadar menekan Play.

## Bukti dari gim dan batas penafsirannya

- **Warisan P5, bukan penemuan Royal.** Dalam [laporan Famitsu dari CEDEC+KYUSHU 2017](https://s.famitsu.com/news/201711/13145540.html), desainer UI Atlus menjelaskan garis putih untuk menuntun mata, perubahan tata letak dan sudut untuk membedakan kedalaman menu, serta terang–gelap untuk mengatur prioritas. Gerakan model 3D berakhir pada pose yang disambung ilustrasi 2D. Pelajaran untuk Spotify: rancang *gambar akhir* dulu, lalu buat gerakan yang mengantar mata ke sana. Tidak perlu menyalin tokoh atau pose.
- **Royal memperdalam hubungan antarsistem.** Dalam [wawancara Wada dan Ito, terjemahan Persona Central](https://personacentral.com/persona-5-royal-developer-interview-new-elements-themes/), tim membahas kepadatan P5, kenyamanan, serta hubungan antarelemen. Wada menggambarkan Thieves Den sebagai galeri pribadi yang bisa ditata. Nama Royal bukan petunjuk untuk menambahkan emas ke setiap komponen.
- **Royal punya dua bentuk kerja sama yang berbeda.** [Atlus, Phantom Life, bagian pertarungan](https://p5r.jp/phantom_life/#sec4) menjelaskan Showtime sebagai aksi pasangan dan Baton Pass yang menguat bersama ikatan. [PlayStation.Blog](https://blog.playstation.com/2020/05/07/editors-choice-persona-5-royal-steals-hearts-with-style/) membahas akses Baton Pass sejak awal di Royal. [Baton Pass sendiri sudah ada di P5](https://www.rpgsite.net/feature/5469-persona-5-confidant-choices-unlocks-for-fool-magician-judgement-igor-morgana-sae). [Inside Games](https://inside-games.jp/article/2022/10/21/141287_2.html) mencatat huruf potongan yang tidak seragam pada menu Royal sekaligus keterbacaannya. Tidak ada sumber ini yang menentukan durasi animasi Spotify.

## Prototipe pertama: satu penanda, tiga posisi

1. **Memilih.** Di Your Library, ujung bidang merah pada playlist terpilih membentuk takik putih yang mengarah ke panel tengah. Biarkan daftar lain tenang. Fokus keyboard tetap punya garis sendiri. Jangan menyamakan sorotan pointer dengan pilihan aktif.
2. **Masuk.** Saat halaman playlist benar-benar berubah, garis putih pendek berangkat dari sisi pustaka dan berhenti sebagai garis bawah judul. Bidang merah besar di belakang judul terpotong oleh sampul asli, bukan poster tambahan. Coba satu judul dengan dua ukuran huruf yang sengaja dikomposisikan; jangan memberi setiap kata kotak identik. Jika judul panjang, pakai satu bidang dan teks utuh. Di layar sempit, mulai dari tepi konten.
3. **Meneruskan.** Saat Spotify mengonfirmasi lagu baru, pindahkan penanda dari baris lama ke baris aktif jika keduanya terlihat. Jika tidak, cukup ubah penanda di pemutar. Ini tafsir Baton Pass, bukan klaim bahwa Spotify tahu alasan pergantian. Jangan menggeser baris, menggulir paksa, atau memunculkan banner. Satu nama artis, satu judul, tetap bisa diklik.

**Satu momen khusus Royal:** di panel Now Playing yang terbuka, dua artis yang benar-benar punya dua tautan kredit mendapat dua potongan kertas berlawanan arah, dengan bobot setara. Pertemuan kedua tepi membentuk satu takik di bawah judul. Ini tafsir Showtime. Jangan memecah teks berdasarkan koma atau `feat.`. Kalau ruang tidak cukup atau kredit tidak jelas, pertahankan tampilan asli.

**Eksperimen terpisah:** jadikan pilihan playlist yang disematkan sebagai galeri kecil ala Thieves Den. Gunakan koleksi yang sudah dipilih pendengar, bukan riwayat baru atau sistem poin. Tunda sampai tampilan pustaka biasa berhasil berdiri sendiri.

## Apa yang dipangkas dan cara menilai hasilnya

- Hilangkan percikan global dan sapuan pada klik Play. Kalender berubah hanya saat tanggal atau bagian hari berubah, bukan setiap menit. Simpan kejutan bulan purnama di kalender. Pertahankan pemicu rahasia `p5` sebagai aksi sengaja, bukan efek rutin.
- Uji tanpa poster, tanpa nama fiktif, dengan sampul foto, judul Indonesia panjang dan Jepang, serta 1/2/3 artis. Bandingkan layar diam dan rekaman navigasi. Jika layar diam masih terasa seperti kumpulan kartu, perbaiki komposisi sebelum menambah animasi.
- Coba pindah playlist dengan keyboard, lewati tiga lagu cepat, putar ulang lagu yang sama, dan ciutkan pustaka. Penanda harus berakhir di tempat yang benar, tanpa antrean animasi. Bila data atau elemen asli tidak tersedia, jangan menebak.
- Pertahankan chip persegi dan status ARIA. Comfort dan reduced motion menampilkan posisi akhir langsung, tanpa sapuan. Uji Spotify desktop sebelum menyimpulkan hasil; mock tidak membuktikan perilaku klien asli.

## Hasil implementasi v1.4.0

Takik pustaka, garis masuk 240 ms, Baton Pass dan Showtime kini terpasang di tema. Judul pendek memakai huruf awal yang lebih besar. Judul panjang atau non-Latin tetap utuh. Penanda mengikuti URI yang berubah dan menggunakan ikon equaliser bila baris tidak menyediakan URI. Bila tujuan tidak terlihat atau ambigu, penanda muncul di pemutar. Tidak ada perubahan pada sampul asli.

Uji Chromium dengan Spicetify tiruan: 93 pemeriksaan regresi dan 38 pemeriksaan alur playlist lulus. Pratinjau 1440 x 900, 880 x 700 dan 720 x 450 memakai ilustrasi lanskap orisinal, bukan foto atau tangkapan Spotify. Uji mencakup judul Indonesia dan Jepang, tombol edit, kredit 1/2/3 artis, pergantian cepat dan keterlambatan metadata. Tampilan dan interaksi Spotify desktop masih perlu dinilai langsung.

## Iterasi komposisi setelah penilaian pengguna

Versi pertama dinilai terlalu sepi saat diam. Fokus revisi bukan menambah animasi, melainkan membuat kepala daftar putar seperti panel komik: judul berbayang tinta, sobekan bidang merah, pola titik cetak, serta tangan bersarung yang menyodorkan kartu tantangan. Ilustrasi SVG orisinal mendapat ruang sendiri dan tidak menangkap klik. Jika panel menyempit, ruang itu dikembalikan ke judul. Comfort mode menghilangkan ilustrasi dan mempertahankan judul tegak. Pustaka tetap menjadi zona yang lebih tenang; garis aksi dan aksen penanda ditempatkan di luar area bacaan durasi lagu.

Validasi iterasi ini: 93 pemeriksaan regresi dan 47 pemeriksaan terfokus di Chromium. Pemeriksaan baru mencakup pemuatan SVG, ruang ilustrasi pada tiga ukuran jendela, pembungkus header bertingkat, Comfort mode, dan tautan judul Now Playing dengan struktur seperti klien desktop.

Tangkapan Spotify dari pengguna menunjukkan halaman Album, yang memakai struktur berbeda dari daftar putar. Iterasi lanjutan membingkai sampul album asli sebagai fokus, dengan bidang merah berpola titik dan garis tinta di belakangnya. Kartu tantangan tetap terpisah dan menghilang pada panel sempit. Klik sampul, tautan artis, dan tombol Spotify tetap asli. Navigasi album tidak memicu animasi masuk daftar putar atau Baton Pass.

39 pemeriksaan Album lulus di Chromium, termasuk ambang lebar panel 649/650 px, judul panjang dan non-Latin, serta aktivasi sampul lewat tetikus dan keyboard. [Pratinjau Album](../screenshots/album.png) menggunakan album fiktif dengan sampul orisinal. Spicetify berhasil menerapkan CSS dan JavaScript yang sama dengan sumbernya; tampilan Album di Spotify asli belum dinilai setelah pemasangan.

## Baton Pass yang lebih terlihat

Takik baris saja mudah terlewat. Setiap pergantian URI yang terkonfirmasi kini juga memicu sapuan kertas 440 ms di batas atas pemutar, baik baris lagu terlihat maupun tidak. Sapuan tidak menutupi durasi atau memindahkan kontrol. Data pemutar yang sesaat kosong tidak dihitung sebagai pergantian lagu, dan pemeriksaan status pemutar melengkapi notifikasi `songchange` tanpa memutar ulang animasi untuk URI yang sama. Comfort mode, pengurangan gerak, dan sakelar Baton Pass tetap dihormati.

## Pemolesan setelah audit playbar, panel, dan navigasi

Bingkai putih gading di pemutar menonjol di atas lapisan merah, bahkan saat diam. Sayatan di ujung kanan lebih sempit agar tidak bersaing dengan tombol antrean; tepi tinta memisahkan sapuan Baton Pass dari bingkai putih. Garis panel daftar putar sekarang mengikuti judul di bawah baris terakhir, dan pola titik album lebih tenang di belakang judul. Judul kartu di rak Beranda yang didukung memakai label potongan kertas di bawah sampul, bukan di atasnya.

Pencarian ringkas kembali menyembunyikan teks saat hanya ikonnya yang tampil. Penanda fokus keyboard tidak terpotong di profil, kalender, atau judul lagu di pemutar. Baris pustaka yang diciutkan tidak bergeser saat dipilih, dan nama panjang di Now Playing dapat dilipat ke baris baru di kedua mode. Validasi Chromium tiruan: 93 pemeriksaan regresi, 69 pemeriksaan terfokus, dan 39 pemeriksaan Album. Tata letak dan interaksi di Spotify asli masih perlu diperiksa langsung.
