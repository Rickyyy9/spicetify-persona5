# Riset Mendalam: Tata Bahasa Visual UI Persona 5 dan Penerapannya pada Tema Spicetify

**Tanggal riset:** 24 Desember 2026
**Ruang lingkup:** *Persona 5* (Atlus, 2016/2017), *Persona 5 Royal* (2019/2020), dengan pembanding *Persona 5 Strikers*, *Persona 5 Tactica*, dan komentar pengembang tentang *Metaphor: ReFantazio*.
**Digunakan untuk:** tema Spicetify orisinal `Rickyyy9/spicetify-persona5` (`Persona5/user.css`, `theme.js`, `color.ini`, `assets/*.svg`).
**Sifat dokumen:** riset sekunder (telaah sumber), bukan playtest langsung atau wawancara primer.

> **Cara membaca label bukti**
> - **[T1] Primer pengembang** — pernyataan langsung art director/UI lead/director di wawancara, panel CEDEC, atau kolom majalah.
> - **[T2] Dokumen resmi** — style guide/brand guide terbitan resmi Atlus/SEGA.
> - **[T3] Analitis** — jurnal akademik, liputan jurnalistik yang mengutip pengembang, atau analisis desain yang memverifikasi klaimnya.
> - **[T4] Sekunder/komunitas** — blog penggemar, daftar komunitas, situs referensi; berguna sebagai petunjuk, bukan kebenaran tunggal.

---

## 1. Ringkasan eksekutif

1. **UI Persona 5 lahir dari krisis bisnis, bukan sekadar eksperimen estetika.** Menjelang *Persona 3*, Atlus menghadapi anggapan "gim Atlus menarik tetapi tidak laku"; UI lalu diubah dari "pahlawan tanpa nama" menjadi "pahlawan yang berteriak" untuk memperluas audiens dengan biaya rendah. Warna utama, logo, dan font kunci dipilih lebih dulu, baru elemen lain. [T1]
2. **Konsepnya "pop punk": pop = berorientasi massa, punk = anti-kemapanan.** Energi itu diwujudkan lewat huruf potong-tempel ala surat tebusan/kliping koran, bidang miring, dan gerak cepat — tetapi tetap dijaga agar informasi terbaca. [T1]
3. **Disiplin warna sangat ketat: merah, hitam, putih.** *Persona 5* sengaja nyaris tidak memakai sub-color (kecuali angka HP/MP) agar merah tetap dominan. Hierarki informasi dijaga lewat **garis putih pemandu pandangan**, **perubahan sudut/layout**, dan **pencahayaan (terang = penting, redup = kurang penting)**. Pengecualian terbatas ada di toko gun (hijau) dan klinik (biru), yang mengutamakan keterbacaan. [T1][T3]
4. **Tipografi adalah dua sistem yang berbeda peran.** Judul/menu memakai huruf dekoratif "potongan koran" dengan inversi 1–2 huruf dalam kotak; nilai yang berubah-ubah (dialog, statistik, instruksi) memakai sans-serif polos. Panduan gaya resmi 2016 merinci resepnya: campur serif + sans-serif, beri sudut pada tiap huruf, kotaki huruf satu per satu, balik warna 1–2 huruf per kata, miringkan/perspektifkan. [T2][T3]
5. **Merah "resmi" di panduan gaya 2016 adalah `#E52823` (RGB 229, 40, 35), hitam `#030000`–`#000000`, putih `#FFFFFF`.** Tema saat ini memakai `#E60012`; ini perlu dikaji ulang, terutama karena rasio kontras teks merah kecil di atas hitam berada di ambang gagal WCAG AA (lihat §4.2 dan §6). [T2]
6. **Gerak adalah bagian dari informasi, bukan hiasan.** Data menu di-cache agar menu muncul tanpa jeda; model 3D berpose lalu "dibekukan" menjadi potongan 2D; latar bergerak lebih lambat daripada menu; transisi miring menutupi pemuatan; "kalau bergerak, ia berbunyi". Namun versi awal pernah "terlalu agresif" dan terlalu diagonal, lalu dikalibrasi turun agar tetap terbaca. [T1][T3]
7. **Keterbacaan adalah kompromi yang diakui sendiri oleh pembuatnya.** Hashino menyebut menu *Persona 5* "pada awalnya mustahil dibaca"; Sakurai mencatat UI-nya "tidak lazim berantakan" dan lebih lambat dipelajari; kritikus menyoroti kontras merah-di-hitam dan huruf yang tingginya berbeda-beda. *Persona 5 Royal* meresponsnya dengan konsep "pendalaman" dan kenyamanan bermain; *Tactica* menjadi lebih mudah dibaca dengan gaya Constructivism. [T1][T3]
8. **Peluang terbesar untuk tema Spicetify ini bukan menambah lebih banyak efek, melainkan menambah tiga tanda tangan yang belum ada:** (a) perlakuan judul "surat tebusan" dengan satu huruf terbalik dalam kotak, (b) garis putih/tebasan diagonal saat tampilan berganti, dan (c) mode "Comfort/Readability" ala *Royal* yang mengurangi kemiringan dan menaikkan kontras. Semuanya bisa dibuat orisinal tanpa aset resmi Atlus. [Sintesis]

---

## 2. Pertanyaan riset dan ruang lingkup

**Pertanyaan utama:** Apa saja prinsip tata bahasa visual UI *Persona 5* yang dapat diverifikasi dari sumber pengembang, dokumen resmi, dan analisis pihak ketiga?

**Sub-pertanyaan:**
1. Bagaimana filosofi dan proses kreatif di balik UI *Persona 5*?
2. Bagaimana sistem warna, tipografi, bentuk, komposisi, gerak, dan hierarki informasinya bekerja?
3. Apa kritik keterbacaan/aksesibilitasnya, dan bagaimana *Persona 5 Royal* serta seri turunannya merespons kritik itu?
4. Prinsip mana yang bisa ditransfer secara sah dan orisinal ke tema Spicetify berbasis CSS/JS?

**Di luar ruang lingkup:** orchestration audio lengkap, narasi/cerita, mekanika pertempuran, dan aset seni/karakter resmi (tidak akan digunakan).

---

## 3. Metodologi dan penilaian kualitas bukti

Riset dilakukan pada 24 Desember 2026 melalui pencarian web, pengambilan halaman penuh, arsip Wayback Machine, dan ekstraksi teks/vektor dari PDF. Halaman yang memblokir pengambilan langsung diakses lewat arsip atau dicatat sebagai "hanya cuplikan".

| Tingkat | Sumber | Kekuatan | Keterbatasan |
|---|---|---|---|
| T1 | Panel CEDEC+KYUSHU 2017 (Sutoh & Wada) via Persona Central & Siliconera; wawancara Famitsu #1449 (2016) via Persona Central/Play-Asia; wawancara Eurogamer dengan Hashino (2017); wawancara pengembang *Royal* (Persona Central, 2020); komentar Hashino di The Verge & GamesRadar+ (2024); wawancara audio CRIWARE (2017); kolom Sakurai (2016) | Pernyataan langsung pembuat tentang niat dan proses | Sebagian terjemahan tidak resmi/Sunior; kutipan bisa terpotong; konteks wawancara berbeda-beda |
| T2 | *Persona 5 Style Guide* (PDF 7 halaman, 2016, via SEGA Retro) | Dokumen resmi berisi aturan warna, logo, tipografi, zigzag/bintang | Ini panduan brand/promosi, bukan spesifikasi UI dalam gim; nilai warna PDF adalah konversi CMYK→RGB |
| T3 | Jurnal: Hidayah & Rochmawati (2024); Sagae dkk. (2019, abstrak). Jurnalistik: Eurogamer, Kotaku, Inverse, Push Square. Analisis: Jiaxin Wen (2017), Kinga Olszewska (2022), findman (2020) | Memberi contoh visual, sintesis, dan kritik | Beberapa hanya cuplikan; kualitas metodologi bervariasi (lihat catatan di §4.8) |
| T4 | Daftar perubahan *Royal* di Reddit; FindFont; Curio (2026); blog penggemar lain | Detail operasional dan kosakata desain | Tidak diverifikasi ketat; Curio terbukti memuat kekeliruan atribusi kredit |

**Catatan kredibilitas penting:**
- Artikel Curio (2026) berguna secara deskriptif, tetapi menyebut Shigenori Soejima sebagai "art director" dan mengklaim "tanpa gradasi atau glow". Sumber T1 justru menyebut Masayoshi Sutoh sebagai art director/lead UI *Persona 5* dan menjelaskan permainan *lighting*/pencahayaan. Klaim Curio tidak dipakai sebagai bukti tunggal.
- Makalah Hidayah & Rochmawati (2024) di jurnal *Diva Gatra* memiliki **abstrak bahasa Inggris yang tidak cocok** dengan isi (membahas camilan tradisional Sulawesi). Isinya tetap relevan sebagai survei kecil, tetapi bobot buktinya diturunkan.
- Halaman penuh Ridwan Khan (Medium) dan PDF penuh Sagae dkk. (Blucher) menolak akses (403); klaim dari keduanya hanya dipakai bila didukung sumber lain atau ditandai "cuplikan".
- **Tidak ada identifikasi resmi font UI/logo *Persona 5*.** Atlus tidak pernah menerbitkannya; situs FindFont menyatakan font tidak teridentifikasi dan penggemar mencocokkan logo ke Arial Bold/Futura Bold yang dimiringkan sekitar 32–33°. [T4]

---

## 4. Temuan

### 4.1 Filosofi dan proses kreatif: UI sebagai "pahlawan yang bersuara"

- **Titik balik *Persona 3*.** Wada menuturkan bahwa setelah *Persona 2: Eternal Punishment* (2000), divisi consumer Atlus berada dalam krisis karena "gim Atlus menarik, tetapi tidak laku". *Persona 3* dirancang untuk memperbarui citra seri dan memperluas audiens dengan anggaran terbatas; salah satu kebijakannya adalah **memperkuat UI secara menyeluruh** — dari "pahlawan tanpa nama" (*unsung hero*) menjadi "pahlawan yang tegas" (*strong assertive hero*). Penguatan UI sekaligus memperkuat warna khas judul, menyatukan aset, dan memperbaiki pengalaman pengguna dengan biaya rendah. [T1: Persona Central, 2017; Siliconera, 2017]
- **Urutan keputusan desain.** Sutoh menjelaskan bahwa tugasnya adalah "membuat kemasan untuk judul" (*package for the title*). Karena kesan pertama paling kuat ditentukan warna, **warna utama dipilih lebih dulu**, lalu **logo judul**, lalu **font kunci**. Setelah itu barulah sub-color, layout, dan implementasi. Contoh: P3 biru/teal, P4 kuning cerah, P5 merah padam (*crimson*), *Catherine* pink mencolok. [T1]
- **Konsep "pop punk".** Pop berarti berorientasi massa; punk berarti melawan kemapanan. Perpaduan ini tampak pada elemen "populer" seperti balon kata/komik dan tipografi ala zine punk/kliping koran yang menolak kerapian. [T1; Riset menemukan istilah "surat tebusan" (*ransom note*) dan "fanzine punk" berulang di sumber T3/T4 — sebuah penafsiran desain yang konsisten, bukan istilah resmi Atlus.]
- **UI bukan lapisan netral.** Wawancara 2016 menegaskan bahwa Sutoh sengaja menghindari gradasi dan memilih *flat fill*; setiap entri menu dianimasikan; data GUI disimpan di memori *Resident Areas* sehingga menu muncul tanpa lag begitu tombol ditekan. Sutoh bergabung dengan Atlus pada 1999 dan mengerjakan UI *Shin Megami Tensei III: Nocturne* seorang diri sebelum *Persona 3*, *4*, *5*, dan *Catherine*. [T1: Persona Central, 2016]
- **Tujuan akhir menurut Sutoh (2017):** UI yang "intuitif dan secara santai membimbing" (*intuitive and casually guiding*), di mana "santai" berarti "menyenangkan" atau "mengejutkan". [T1]
- **Tema sebagai sumber bentuk.** Hashino dalam wawancara Eurogamer menjelaskan bahwa gaya visual harus mencerminkan kisah pembentukan diri dan pemberontakan remaja; UI menjadi medium untuk mengontraskan kehidupan sekolah yang membosankan dengan kehidupan "Pencuri Hati" yang mendebarkan. [T1: Eurogamer, 2017]

### 4.2 Sistem warna

**Prinsip yang terdokumentasi:**

1. **Satu warna utama yang agresif:** merah padam (*crimson*) untuk P5. [T1]
2. **Menahan diri dari sub-color:** P5 tidak memakai sub-color selain untuk angka **HP/MP** agar merah tetap menonjol. [T1: Persona Central 2017; Siliconera 2017]
3. **Hitam dan putih sebagai "sub-color" kontras tinggi:** Sutoh menyebut setelah mencoba teks hitam dan putih, ia yakin dengan kombinasi itu untuk merah padam. [T1: 2016]
4. **Putih sebagai pembawa makna utama:** informasi relevan selalu berada di sisi yang sama dengan warna putih yang dominan. [T1: Siliconera 2017]
5. **Pencahayaan cair untuk hierarki:** area dengan informasi berprioritas tinggi mendapat pencahayaan lebih terang; area kurang penting lebih redup. [T1: Persona Central 2017]
6. **Pengecualian kontekstual:** toko gun Iwai memakai hijau neon, klinik Tae Takemi memakai biru; statistik memakai aksen magenta/turquoise dengan latar hitam dan garis putih. Pada dua toko itu, keterbacaan ditempatkan di atas gaya dan jumlah uang pemain dibuat jauh lebih besar. [T3: Olszewska, 2022; diuatangi Hidayah & Rochmawati, 2024; Wen, 2017]
7. **Panduan gaya resmi 2016** menyebut skema "merah, hitam, putih", dengan "merah sesuai spesifikasi di sebelah kanan". Dari ekstraksi vektor PDF, isian merah yang konsisten di seluruh halaman adalah **`#E52823` = RGB(229, 40, 35)**; hitam tinta `#030000`, putih `#FFFFFF`. [T2]

**Catatan:** merah `#E52823` di atas hitam `#030000`/`#000000` menghasilkan kontras sekitar 4,6:1 (lolos AA teks normal di atas hitam murni), tetapi di atas latar gelap kebiruan seperti `#0B0A0C` turun ke 4,38:1. Ini penting untuk tema (lihat tabel di §6). Nilai hex dari PDF adalah hasil konversi dari nilai cetak CMYK, jadi bukan nilai "kanonik digital", melainkan indikasi kuat keluarga merah yang dimaksud pada 2016.

### 4.3 Tipografi

**Panduan gaya resmi (2016) — resep "potongan koran":** [T2]
- Gabungkan beberapa font ortodoks (campur **serif + sans-serif**).
- Bermain-main dengan tampilan tiap huruf; beri **sudut** pada setiap huruf.
- Campur huruf besar dan kecil; buat **kotak untuk tiap huruf secara individual**.
- **Balik (invert) satu atau dua huruf per kata**; bila perlu tambahkan garis luar (*outline*) untuk seluruh kata.
- Miringkan kata dan/atau beri perspektif.
- Untuk **badan teks yang lebih panjang**, gunakan **sans-serif** dengan kemiringan/sudut.

**Tanda tangan visual yang dikonfirmasi analisis pihak ketiga:**
- Setiap judul memiliki **satu karakter dengan latar kotak warna terbalik** yang memperkuat kesan tidak teratur. [T3: Wen, 2017]
- Huruf "potong-tempel" memiliki tinggi, ukuran, dan gaya berbeda; ini artistik tetapi menyulitkan pembacaan. [T3: Olszewska, 2022]
- **Pembagian peran fungsional:** font sans-serif sederhana untuk **nilai yang berubah-ubah** (dialog, statistik, instruksi); font ornamental untuk **elemen berulang yang mudah dihafal** (opsi menu, nama karakter). [T3: Olszewska, 2022]
- Di layar **pertempuran**, opsi ditulis besar dan tebal dengan perubahan warna pada satu huruf saja — jauh lebih sederhana daripada menu utama. [T3: Olszewska, 2022]
- **Judul besar berbahasa Inggris** dipertahankan di semua versi bahasa (Jepang, Inggris, Mandarin), membantu kohesi visual lintas lokalisasi. [T3: Wen, 2017]
- Hashino mengakui elemen sudut P5 awalnya "mustahil dibaca", lalu dikalibrasi berkali-kali sampai terbaca. [T1: The Verge, 2024]
- *Persona 5 Royal* menambahkan font teks dialog baru untuk rilis terlokalisasi dan efek jendela dialog baru. [T3: Push Square, 2020]

**Font saat ini di tema:** `Anton` (display), `Barlow Condensed` (kondensasi), `Space Grotesk` (body). Ini bukan font resmi Atlus (memang tidak boleh/tidak perlu meniru persis) dan sudah sesuai semangat: display untuk judul, body sans-serif untuk teks fungsional. Peluang peningkatan ada pada **pola "satu huruf terbalik dalam kotak"** dan **pembagian tegas antara teks dekoratif vs teks nilai**.

### 4.4 Bentuk, komposisi, dan layering

- **Bidang miring dan potongan kertas (*oblique / papercut*):** UI memakai banyak sudut miring dan bentuk tidak beraturan; ini menopang tema pencuri yang "tidak normal" dan surat pemberitahuan (*yokokujō* / calling card) yang dibuat dari kliping koran. [T3: Wen, 2017]
- **Isian datar, tanpa gradasi:** Sutoh memilih mengisi tiap grafik secara penuh daripada menambah gradasi. [T1: 2016]
- **Garis tepi tebal ala komik:** membantu teks terbaca di dalam kotak dan menyatukan elemen 2D dengan adegan 3D. [T3: Wen, 2017]
- **Sudut siku dan bayangan keras:** sintesis Curio menyebut sudut tidak pernah membulat, bayangan keras teroffset, dan bidang miring; ini konsisten dengan tangkapan layar yang dirujuk sumber lain, meski klaim "tanpa glow" perlu ditolak (lihat §4.8). [T4 + T3]
- **Zigzag, sobekan, bintang, cipratan:** panduan gaya resmi lebih memilih **zigzag** daripada sobekan, dan menambahkan **cipratan atau bintang** sesuai kebutuhan — tetapi **hemat** pada latar merah. [T2]
- **Garis putih sebagai rel pemandu:** saat menu dibuka, **garis putih digambar di tengah layar** untuk menuntun pandangan; pengguna memakai garis sebagai titik acuan visual. [T1: Persona Central 2017; dikonfirmasi findman, 2020]
- **Komposisi yang mengikuti arah pandang dan prioritas:** saat berpindah ke posisi lebih rendah, layout dan sudut diubah; informasi penting diletakkan di sisi putih; pencahayaan mengatur prioritas. [T1]
- **Menu tempur sebagai perspektif satu titik:** tiap tombol berupa segitiga panjang yang **menunjuk ke karakter yang sedang mendapat giliran**, menciptakan kedalaman pada UI 2D; karakter di kiri, musuh di kanan, sehingga menu tidak menutupi adegan. [T3: Wen, 2017]
- **Tangan karakter sebagai penunjuk:** animasi tangan karakter muncul saat menu dipanggil dan mengarahkan perhatian ke menu di tengah. [T3: Wen, 2017]
- **Model 3D + potongan 2D:** layout dibuat di Photoshop; motion designer menentukan pose; alat khusus merender/mengambil gambar pose 2D; lalu tekstur ilustrasi 2D dipotong agar alur animasi mulus hingga pose terakhir. [T1: Persona Central 2017; Siliconera 2017]

### 4.5 Gerak, ritme, dan suara

- **Muncul instan, bukan menunggu:** data GUI sudah berada di memori *Resident Areas* sehingga menu muncul tanpa lag saat tombol ditekan — Sutoh menyebut ini hal yang sangat ia perhatikan. [T1: 2016]
- **"Kalau bergerak, ia berbunyi":** desainer suara Tsuchiya menjelaskan bahwa setiap gerakan dan perasaan waktu dimaknai bunyi; untuk P5, system SE sengaja dibedakan dari P3/P4 yang dulu berbagi bunyi yang sama. [T1: Persona Central 2016; CRIWARE 2017]
- **Ritme berlapis:** latar (bintang/transformasi bentuk) bergerak **lebih lambat** daripada animasi menu, sehingga perhatian tertuju ke menu namun layar tetap terasa hidup dan cepat. [T3: Wen, 2017]
- **Transisi sebagai penutup pemuatan:** animasi antar-hari (pisau menancap di tanggal baru, kota berubah dari malam ke pagi) dan antar-lokasi (orang-orang di dalam kereta bawah tanah) menggantikan layar hitam/spinner dan memperkuat suasana. [T3: Wen, 2017]
- **Tebasan miring, bukan `fade`:** transisi menggeser bidang secara diagonal; bentuk bergeser menuntun perhatian dari satu area ke area lain. [T3: Wen, 2017; T4: Curio, 2026]
- **Evolusi ke arah terkendali:** Hashino menuturkan versi awal UI "sangat agresif dianimasikan"; pesan yang ditampilkan terlalu diagonal sampai tim berkata "ini terlalu berlebihan". Orientasi pesan lalu sedikit diputar dan animasi "ditenangkan" untuk mencapai keseimbangan gaya dan kenyamanan. [T1: Eurogamer, 2017]
- **Kompleksitas produksi:** menurut Hashino (2024), setiap menu di gim Atlus memiliki desain dan program terpisah; "ini sebenarnya sangat menjengkelkan untuk dilakukan" dan memakan banyak waktu. [T1: The Verge, 2024]
- **Konsistensi tim:** Hashino dan Soejima menekankan "kesatuan" (*unity*), "gelombang yang sama", dan UI sebagai kendaraan interaksi yang harus terasa enak. [T1: GamesRadar+, 2024]

### 4.6 Usabilitas, kognisi, dan aksesibilitas: kompromi yang diakui

**Masalah yang diakui:**
- **Kontras:** sebagian huruf/kalimat ditulis merah di atas hitam sehingga kontrasnya rendah; huruf potong-tempel dengan tinggi/gaya berbeda juga memperlambat pembacaan. [T3: Olszewska, 2022]
- **Beban visual:** layar penuh statistik, efek status, dan animasi dapat membanjiri pemain baru; teks kecil di layar genggam/portabel dikeluhkan. [T3: Hidayah & Rochmawati, 2024]
- **Kurva belajar:** Sakurai mencatat UI P5 "tidak lazim berantakan" (*unconventionally cluttered*) dan lebih lambat untuk dipelajari dibanding UI yang serba jelas; UI normalnya seperti "laci", sedangkan P5 mengambil peran aktif dalam presentasi. Setiap gim memiliki tujuan UI yang berbeda (mis. kesederhanaan *Pokémon GO* vs kepadatan P5). [T1/T3: Source Gaming, 2016]
- **Lokalisasi:** teks Inggris besar di judul membantu kohesi, tetapi volume teks dan panjang kata antar-bahasa tetap menjadi tantangan. [T3: Source Gaming; Wen, 2017]
- **Kejenuhan warna:** kontras tinggi di seluruh UI berisiko melelahkan mata; jeda dan transisi membantu mengimbanginya. [T3: Wen, 2017]

**Mitigasi yang dipakai P5 (dan relevan untuk tema):**
1. Judul dekoratif dibuat **besar** sehingga terbaca dari jauh. [T3]
2. Nilai variabel memakai **sans-serif polos**; hanya label berulang yang ornamental. [T3]
3. **Garis putih** dan **pencahayaan** menjadi penanda hierarki di luar warna. [T1]
4. Teks diberi **latar hitam/merah solid atau outline putih** agar terpisah dari dunia gim. [T3]
5. Di layar transaksional (toko), **keterbacaan mengalahkan gaya**. [T3]
6. Opsi tempur **disederhanakan** dan dipetakan ke tombol wajah kontroler dengan ikon berwarna; tutorial *Royal* menampilkan glyph tombol yang bentuknya sesuai tombol asli. [T3/T4: findman, 2020; daftar Reddit, 2020]

### 4.7 Evolusi: *Royal*, *Strikers*, *Tactica*, dan pelajaran *Metaphor*

**Persona 5 Royal (2019/2020) — "pendalaman" dan kenyamanan.** [T1: Persona Central, 2020]
- Konsepnya adalah *deepening*: karena kepadatan konten P5 sudah tinggi, tim memperdalam tiap elemen — membuatnya lebih nyaman dimainkan, memperbaiki tautan antar-elemen, dan mengoptimalkan berdasarkan umpan balik pemain — lalu menambahkan elemen baru di atasnya.
- Wada mengakui bahwa P5, meski berisi banyak konten, juga meninggalkan banyak hal yang mereka renungkan kembali setelah rilis; umpan balik pemain dipakai untuk mendesain ulang.
- Perubahan UI yang terdokumentasi: [T3: Push Square, 2020; T4: daftar Reddit, 2020] potret pesta dengan **tiga sudut pandang** (kepala menunduk, menengadah, normal) dengan 2–3 ekspresi; **latar animasi** di aplikasi obrolan; transisi antar-area berubah sesuai waktu/hari dan lebih halus; **glyph tombol berwarna dan berbentuk sesuai tombol** di prompt tutorial; tutorial bisa dimundurkan/dimajukan; tab "Order Obtained" untuk mengurutkan item terbaru; ikon topeng di kompedium; *Assist Commands*; ikon minimap untuk Confidant; font dialog baru untuk rilis lokal; efek jendela dialog baru.

**Persona 5 Strikers (2021) — menu sebagai karakter.** Menu tetap "ribut warna dan ekspresi" tetapi **transisinya mulus, bukan potongan kasar**; saat menyelami submenu Equipment, Joker dan Ryuji bergerak bersama di gang seperti sedang menyusup; menu skill Makoto berlatar rencana/blueprint, menu option Futaba berlatar komputer. [T3: Kotaku, 2021]

**Persona 5 Tactica (2023) — Constructivism dan keterbacaan.** Gaya bergeser ke Constructivism Rusia awal abad ke-20; desain yang **kurang dinamis** dan **font yang lebih mudah dibaca** membuat menu lebih dapat diakses, meski masalah keterbacaan P5 sebagian masih terbawa. [T3: Inverse, 2023]

**Metaphor: ReFantazio (2024) — pelajaran proses.** Setiap menu adalah program dan desain terpisah; hasilnya indah tetapi mahal secara waktu. "Know-how bertahun-tahun" dipakai untuk menyeimbangkan fungsi dan keindahan. [T1: The Verge; GamesRadar+, 2024]

### 4.8 Kontradiksi, ketegangan, dan sumber yang lemah

| Ketegangan | Sisi A | Sisi B | Cara menyikapi |
|---|---|---|---|
| **"Tanpa sub-color" vs kenyataan** | P5 hanya memakai merah + hitam/putih untuk UI utama [T1] | Toko gun hijau, klinik biru, statistik magenta/turquoise, aksen emas di Royal [T3] | Prinsipnya "sub-color hanya di konteks terbatas yang butuh keterbacaan/identitas", bukan larangan mutlak |
| **"Flat tanpa gradasi" vs pencahayaan** | Sutoh: menghindari gradasi [T1] | Pencahayaan terang/redup untuk hierarki [T1]; Curio bilang "tanpa glow" [T4] | Curio terlalu menyederhanakan; P5 memakai **kontras nilai/terang-redup**, bukan gradasi dekoratif |
| **"Berantakan tetapi terbaca"** | Dikritik sulit dibaca, bahkan oleh Hashino dan Sakurai [T1] | Garis putih, ukuran besar, sans-serif untuk nilai, latar solid [T1][T3] | Keterbacaan dicapai lewat **sistem penyeimbang**, bukan dengan menghilangkan gaya |
| **"Populer vs punk"** | Pop = ramah massa, mudah dipahami [T1] | Punk = menolak kemapanan, padat, mengejutkan [T1] | Tegangan itu memang disengaja; tema harus punya "rem" (toggle Comfort) agar tidak mengorbankan pengguna |
| **Kredit seni** | Curio menyebut Soejima sebagai art director [T4] | Sumber T1 menyebut Sutoh sebagai art director/lead UI, Soejima character designer [T1] | Jangan mengutip klaim Curio tanpa verifikasi |

---

## 5. Sepuluh prinsip desain yang dapat ditransfer

1. **Warna utama dulu, lalu logo, lalu font kunci.** Dalam konteks tema: palet dan aksen harus konsisten sebelum menambah dekorasi.
2. **Satu merah, hitam, putih — sisanya pengecualian yang dibenarkan.** Aksen lain hanya di area terbatas (mis. album color di player/now playing) dan tidak boleh mengalahkan identitas merah.
3. **Prioritas lewat pencahayaan, bukan sekadar warna.** Elemen aktif/terpilih paling terang; metadata sekunder lebih redup; merah adalah penanda, bukan warna teks kecil.
4. **Garis pemandu putih.** Saat tampilan/menu penting muncul, satu goresan/garis putih menuntun mata dengan cepat (≤250 ms).
5. **Judul "surat tebusan" yang terkendali.** Satu huruf terbalik dalam kotak, variasi tinggi/sudut kecil, hanya untuk judul pendek dan besar; teks fungsional tidak pernah ikut "dipotong".
6. **Tipografi dua kecepatan.** Dekoratif = label berulang & besar; sans-serif = nilai yang berubah, instruksi, dan data.
7. **Bidang datar, sudut miring, bayangan keras, nol lengkung.** Konsisten dengan "angular frame"; toggle non-angular adalah pengecualian yang disengaja.
8. **Garis tepi tebal & latar solid.** Teks di atas konten dinamis harus punya "piring" sendiri agar terpisah dari kebisingan.
9. **Gerak: cepat, tegas, berirama; latar lebih lambat daripada UI; menu muncul instan.** Hindari animasi masuk yang menunda keterbacaan.
10. **Selalu ada mode "Comfort".** Pelajaran *Royal* dan *Tactica*: kurangi kemiringan/gerak dan naikkan kontras saat diminta.

---

## 6. Audit singkat tema saat ini vs temuan

Fakta dari kode saat ini: `user.css` (1931 baris; token di baris 28–50), `theme.js` (603 baris; `PALETTE` baris 21–45), `color.ini` (`[phantom]`).

| Aspek | Kondisi tema saat ini | Temuan riset | Kesenjangan / rekomendasi |
|---|---|---|---|
| **Merah utama** | `--p5-red: #e60012`; `color.ini button = E60012`; `PALETTE.button = "E60012"` | Panduan gaya 2016: `#E52823` (RGB 229,40,35), hitam `#030000` [T2] | Selaraskan ke `#E52823` atau dokumentasikan alasan memilih `#E60012`; wajib sinkron di 3 file |
| **Teks aksen di latar gelap** | Baris 917–921: judul trek aktif `color: var(--p5-accent)`; hover link (559, 657, 999, 1227) juga merah | Merah di atas hitam adalah keluhan utama; `#E60012` di `#0B0A0C` = **4,11:1** (gagal AA normal); `#E52823` = **4,38:1** (juga tipis) [T3 + hitung] | Judul trek aktif → `--p5-paper` + penanda blok/garis merah; atau `--p5-red-hot` (`#FF2B3A`, 5,32:1). Hover link boleh merah-hot, bukan merah dasar |
| **Kontras token lain** | `paper`/`ink` = 17,24:1; `paper-dim`/`ink` = 9,17:1; `misc`/`ink` = 5,02:1 | Hierarki terang-redup [T1] | Sudah baik; pertahankan `paper-dim` hanya untuk sekunder, jangan untuk teks utama |
| **Teks di atas blok merah** | Tombol/aksen memakai teks `paper` atau `ink` | `paper` di `#E52823` = 3,93:1; `ink` di `#E52823` = 4,38:1; hitam murni = 4,66:1 | Teks kecil di blok merah sebaiknya hitam murni atau ukuran besar/bold (≥18,7px bold) |
| **Tipografi** | Anton (display italic uppercase) untuk heading/shelf/entity header; Barlow Condensed; Space Grotesk untuk body | Dekoratif untuk label berulang/besar; sans-serif untuk nilai variabel [T3] | Kontrak ini sudah benar arah; tambahkan aturan eksplisit agar durasi, jumlah, tanggal, dan tooltip tidak memakai font display |
| **Pola "satu huruf terbalik"** | Belum ada (hanya `//` merah di depan judul shelf, baris 540–542) | Tanda tangan utama judul P5 [T2][T3] | Tambahkan helper di `theme.js` + CSS untuk heading pendek; hormati reduced-motion/Comfort; jangan diterapkan pada judul trek |
| **Garis putih pemandu & tebasan** | Belum ada; transisi hanya banner lagu `#p5-transition` | Garis putih di tengah saat menu dibuka; tebasan diagonal [T1][T3] | Tambah garis/tebasan singkat saat rute/tampilan berubah atau menu dibuka; `pointer-events: none`; hanya `transform`/`clip-path`/`opacity` |
| **Bentuk & sudut** | `clip-path` miring, `border-radius: 0`, bayangan offset; ada 2px radius di 334/400/704/1255 | Nol lengkung, sudut miring, bayangan keras [T2][T4] | 2px tidak terlihat; pertahankan. Toggle "Angular frame OFF" memakai 8–12px (baris 1690–1760) — itu pilihan pengguna, bukan pelanggaran |
| **Zigzag / bintang / cipratan** | Belum banyak; ada pola titik halftone di beberapa tempat | Panduan gaya: zigzag lebih disukai; bintang/cipratan hemat [T2] | Tambahkan aksen zigzag tipis pada header/kartu kosong dan bintang/cipratan terbatas di permukaan merah |
| **Gerak & ritme** | Mayoritas transisi 0,12–0,35 dtk; background moon-spin 42 dtk; banner 1,8–3,8 dtk; reduced-motion ada (mulai baris 1866) | UI cepat, latar lebih lambat, tanpa penundaan menu, tidak fade-only [T1][T3] | Tambahkan token gerak (`--p5-snap`, `--p5-slash`, `--p5-ambient`); pastikan menu konteks/popover instan tanpa animasi masuk |
| **Mode nyaman/aksesibilitas** | Sudah ada: Background off, Calling card transition, Angular frame, Album colors, reduced-motion sistem | *Royal* mengutamakan kenyamanan; *Tactica* lebih terbaca; kritik beban visual [T1][T3] | Tambah toggle "Comfort / Readability" di submenu Persona 5: matikan rotasi/skew dekoratif, typewriter instan, naikkan sekunder ke `paper` |
| **Aksen kontekstual** | Album colors mengganti `button`, `button-active`, `notification` via `readableAccent` (luminans minimum 0,26) | Sub-color hanya untuk konteks terbatas; merah tetap identitas [T1][T3] | Pertahankan; jangan ganti `nav-active`/`playback-bar` global agar merah tetap dominan. Cek kontras teks di atas aksen album saat mode aktif |

---

## 7. Rekomendasi teknis berprioritas

### P0 — Cepat, berdampak, rendah risiko

**P0-1. Selaraskan merah utama ke nilai panduan gaya resmi (atau putuskan sadar untuk tidak).**
- Ubah `--p5-red` di `user.css` (baris 29), `button` di `color.ini`, dan `PALETTE.button` di `theme.js` menjadi `#E52823` / `E52823`.
- Dampak: `--p5-red` saat ini tidak secara langsung dipakai sebagai `--p5-accent` (yang mengambil `--spice-button`), jadi perubahan harus lewat `color.ini` + `PALETTE` + fallback `#e60012` di `var(--spice-button, #e60012)` (baris 39).
- Catatan: `#E52823` sedikit lebih oranye dan kurang "menyala" daripada `#E60012`; uji visual di headless preview sebelum memutuskan. Jika tetap `#E60012`, dokumentasikan di README sebagai pilihan sadar.

**P0-2. Perbaiki teks merah kecil di atas gelap.**
- Baris 917–921 (judul trek aktif): ganti `color: var(--p5-accent)` menjadi `color: var(--p5-paper)` dan pindahkan merah ke penanda blok/garis kiri atau ikon equalizer.
- Hover link (559, 657, 999, 1227) dan ikon (381, 442): arahkan ke `--p5-red-hot` (`#FF2B3A`) atau `color-mix` yang lebih terang agar ≥4,5:1.
- Tambahkan token `--p5-accent-text: #FF2B3A` untuk teks aksen di latar gelap; jangan pakai untuk latar terang (di atas `paper` hanya 3,24:1).
- Saat mode album colors aktif, `readableAccent` dapat menghasilkan warna terang; verifikasi ulang kontras teks di atas aksen album.

**P0-3. Kontrak tipografi dua kecepatan.**
- Tetapkan di komentar token: `--p5-font-display` hanya untuk judul/label besar (≥18px bold); `--p5-font-condensed` untuk label pendek/meta; `--p5-font-body` untuk semua nilai variabel, durasi, tanggal, jumlah, tooltip, judul trek, dan isi dialog.
- Audit `user.css` agar tidak ada durasi trek/angka yang memakai font display.

### P1 — Tanda tangan visual yang belum ada

**P1-1. Judul "surat tebusan" dengan satu huruf terbalik dalam kotak.**
- Tambahkan di `theme.js` helper `ransomize(el)` untuk elemen heading terbatas: `.main-shelf-title`, `.main-entityHeader-title`, judul banner, nama hari/bulan kalender.
- Aturan: hanya untuk teks ≤ 3 kata / ≤ 28 karakter; setiap huruf dibungkus `<span>` dengan `display:inline-block`, rotasi kecil (−3°…+3°), variasi `font-family` terbatas (Anton ↔ Barlow Condensed ↔ Georgia serif), dan **satu huruf per kata** (mis. huruf kedua/tengah) diberi kotak dengan warna terbalik (`paper` di atas `ink`, atau `ink` di atas `paper`).
- Aksesibilitas: `aria-label` berisi teks asli, huruf-huruf `aria-hidden="true"`; jangan diterapkan pada judul trek atau teks yang bisa dipilih pengguna; batalkan saat `prefers-reduced-motion` atau Comfort ON; hindari menyebabkan layout shift (tetapkan `line-height`, `max-width`, `overflow`).
- Teknis: gunakan `MutationObserver` dengan debounce dan penanda `data-p5-ransom` agar tidak memicu loop saat Spotify merender ulang.

**P1-2. Garis putih / tebasan diagonal saat tampilan berganti.**
- Saat rute berubah (mutasi `.Root__main-view` atau perubahan `location.hash`) atau saat banner muncul, jalankan elemen `#p5-guide-line`: garis putih tipis diagonal yang melintas cepat (180–240 ms) lalu hilang; `position: fixed`, `pointer-events: none`, `z-index` di bawah dialog.
- Dioptimalkan dengan `transform: translate3d()/scaleX()` + `opacity`; tidak memakai `backdrop-filter`.
- Saat `prefers-reduced-motion: reduce`, jangan tampilkan sama sekali.

**P1-3. Token gerak dan ritme.**
- `--p5-snap: 120ms cubic-bezier(0.2, 0.9, 0.2, 1)` untuk selection/hover;
- `--p5-slash: 240ms cubic-bezier(0.7, 0, 0.2, 1)` untuk wipe/banner;
- `--p5-ambient: 42s linear infinite` untuk latar (sudah ada pada `p5-moon-spin`).
- Pastikan popover/menu konteks tidak memiliki animasi masuk yang menunda; durasi hover tetap ≤150 ms.

**P1-4. Hierarki pencahayaan yang eksplisit.**
- Tiga tingkat tokens: `--p5-fg-1: #F5EFE2` (aktif/utama), `--p5-fg-2: #B9AEB0` (sekunder), `--p5-fg-3: #8A7D82` (tersier); baris terpilih/hover adalah yang paling terang.
- Baris terpilih/aktif mendapat penanda merah (blok/garis) alih-alih teks merah.

### P2 — Pemolesan dan kenyamanan

**P2-1. Mode "Comfort / Readability" di submenu Persona 5.**
- Toggle `persona5:comfort` yang saat ON: mematikan rotasi/skew dekoratif dan `ransomize`, membuat typewriter instan (judul langsung tampil), menyembunyikan pseudo-element dekoratif yang mengganggu, menaikkan teks sekunder ke `--p5-paper`, dan mempertahankan palet merah-hitam-putih.
- Ini merespons langsung kritik T3, konsep "kenyamanan" *Royal*, dan keterbacaan *Tactica*.

**P2-2. Zigzag, bintang, cipratan secara hemat.**
- Tambahkan tepi zigzag tipis (SVG/CSS `clip-path`) pada header atau kartu unggulan; bintang/cipratan hanya pada permukaan merah dan dalam jumlah kecil (panduan gaya: "gunakan hemat pada latar merah").
- Jangan menambah pola ke seluruh kartu agar tidak mengalahkan kontras dan performa.

**P2-3. Variasi pose kecil untuk elemen maskot/kartu panggilan.**
- Tiga varian pose/ekspresi (mis. playing / paused / full-moon) untuk seni kartu panggilan di player bar, mengganti pose dengan transisi singkat (60–120 ms), seperti model 3D yang berputar lalu berpose; nonaktif saat reduced motion/Comfort.

**P2-4. Aksen album dibatasi pada zona "Now Playing" dan player bar.**
- Saat ini `albumColorsOn` mengganti `button`, `button-active`, `notification` (dan CSS memakai `--p5-accent` luas). Pertahankan merah untuk navigasi (`nav-active`, `playback-bar`) agar identitas merah tidak hilang; jadikan aksen album sebagai "sub-palette kontekstual" seperti toko hijau/biru di P5.

**P2-5 (opsional, di luar CSS murni).** Suara interaksi halus (klik/hover) tidak disarankan untuk tema Spicetify karena keterbatasan API dan risiko mengganggu; cukup pertahankan ritme visual.

---

## 8. Rencana validasi

Setelah implementasi P0–P1, jalankan:
1. `node --check Persona5/theme.js`; cek keseimbangan kurung `user.css`; validasi semua SVG.
2. Skrip kontras untuk semua pasangan token (target: teks normal ≥4,5:1; teks besar ≥3:1).
3. Harness headless Chrome (`p5preview/index.html` + `cdp-test.mjs`): fallback palette, siklus kalender, semua toggle menu (termasuk Comfort), album colors on/off, pergantian lagu, hover, reduced-motion, mode `#freeze=1` dan `#midnight=1`.
4. Tangkapan layar pada 90×20 dan 110×35 untuk memastikan judul "surat tebusan" tidak menyebabkan overflow, clipping, atau layout shift.
5. Verifikasi manual di Spotify nyata tetap terpisah; jangan mengklaim kompatibilitas Spotify nyata hanya dari CI/headless.

---

## 9. Keterbatasan riset

- **Sumber yang diblokir:** halaman penuh Ridwan Khan (Medium) dan PDF penuh Sagae dkk. (Blucher) mengembalikan 403; sebagian konten diambil lewat arsip Wayback atau hanya dari cuplikan mesin pencari.
- **Tidak ada analisis piksel sistematis** terhadap tangkapan layar gim; nilai warna resmi berasal dari ekstraksi vektor PDF panduan gaya promosi, bukan dari build gim.
- **Sebagian besar wawancara berbahasa Jepang diterjemahkan pihak ketiga** (Persona Central/Play-Asia/Source Gaming); nuansa istilah bisa bergeser.
- **Panduan gaya 2016 adalah dokumen brand/promosi**, bukan spesifikasi UI; aturan tipografinya berlaku untuk materi promosi dan di sini dipakai sebagai bukti niat desain, dengan dukungan sumber T3.
- **Daftar perubahan *Royal* dari Reddit** adalah kompilasi komunitas yang belum diverifikasi frame-by-frame.
- **Bahasa Indonesia:** istilah teknis Inggris/JP dipertahankan bila tidak ada padanan yang lazim.

---

## 10. Daftar pustaka (APA 7)

Atlus. (2016). *Persona 5 style guide* [Panduan gaya]. SEGA Retro. https://segaretro.org/images/d/d0/Persona5_StyleGuide.pdf

Bunting, G. (2023, 2 Desember). The best tactical RPG of 2023 borrows a trick from Soviet propaganda. *Inverse*. https://www.inverse.com/gaming/persona-5-tactica-user-interface

CRIWARE. (2017, 26 Juni). 開発現場の声 – PS4 / PS3『ペルソナ５』サウンドメイキング – アトラス – [Wawancara]. https://game.criware.jp/interview/persona5/

Curio. (2026, 8 November). *What is Persona 5? Design style guide & examples*. https://designbycurio.com/learn/persona-5-phantom-thieves-ui-2016

Eurogamer. (2017, 19 April). *Let's talk about Persona 5's menus* [Wawancara dengan Katsura Hashino]. https://www.eurogamer.net/lets-talk-about-persona-5s-menus

Famitsu. (2017, 13 November). ペルソナ5のUIはこうして生まれた――アトラスがCEDEC+KYUSHU 2017で講演 [Laporan sesi]. https://www.famitsu.com/news/201711/13145540.html

FindFont. (t.t.). *Persona 5 font: What we know + free alternatives*. Diakses 24 Desember 2026, dari https://findfont.co/famous-fonts/persona-5

findman. (2020, 30 Desember). 【ゲームをデザインで見る】ペルソナ５のUIデザインを徹底解説！あのかっこよさの秘密とは？【第二回】. *げに一刻も千金の*. https://www.findmanblog.net/entry/2020/12/30/174818

GamesRadar+. (2024, 19 Juni). *How did Persona 5, Persona 3, and now Metaphor: ReFantazio achieve some of the best UI in JRPG history? Its veteran Atlus director stresses "unity" and support for dev teams*. https://www.gamesradar.com/games/rpg/how-did-persona-5-persona-3-and-now-metaphor-refantazio-achieve-some-of-the-best-ui-in-jrpg-history-its-veteran-atlus-director-stresses-unity-and-support-for-dev-teams/

Hidayah, A. F., & Rochmawati, I. (2024). Studi visual UI dan UX pada gim Persona 5 Royal. *Jurnal Penelitian Mahasiswa Desain (Diva Gatra), 4*(1), 47–59. https://ojs.unikom.ac.id/index.php/divagatra/article/download/12339/4353

Khan, R. (2017, 25 April). The UI and UX of Persona 5. *Medium*. https://ridwankhan.com/the-ui-and-ux-of-persona-5-183180eb7cce

Olszewska, K. (2022, 2 Agustus). Interface so good that people make cosplay of it — Persona 5 UI, controversial, yet brilliant. *Medium*. https://medium.com/@kinga.olszewska/interface-so-good-that-people-make-cosplay-of-it-persona-5-ui-controversial-yet-brilliant-ac1ec4b95229

Parrish, A. (2021, 23 Februari). Persona 5 Strikers' menus are as vibrantly alive as its cast. *Kotaku*. https://kotaku.com/persona-5-strikers-menus-are-as-vibrantly-alive-as-its-1846340592

Persona Central. (2016, 12 September). *Persona 5 developer interview about UI design, sound design and music* [Terjemahan wawancara *Weekly Famitsu* edisi #1449 oleh Play-Asia]. https://personacentral.com/persona-5-interview-ui-design-sound-music/

Persona Central. (2017, 13 November). *Panel on the concept and development behind Persona 5's UI* [Laporan sesi CEDEC+KYUSHU 2017, 28 Oktober 2017]. https://personacentral.com/persona-5-panel-concept-development-ui/

Persona Central. (2020, 8 April). *Persona 5 Royal developer interview on decisions behind new elements and themes* [Terjemahan wawancara *Persona Official Magazine* #2019 ROYAL]. https://personacentral.com/persona-5-royal-developer-interview-new-elements-themes/

Push Square. (2020, 14 Februari). *Persona 5 Royal: Changes – All differences compared to Persona 5*. https://www.pushsquare.com/guides/persona-5-royal-changes-all-differences-compared-to-persona-5

Reddit. (2020, 11 April). *A comprehensive list of changes in Persona 5 Royal* [Postingan komunitas di r/Persona5]. https://www.reddit.com/r/Persona5/comments/fz91lu/a_comprehensive_list_of_changes_in_persona_5/

Sagae, J. Y. B., Battaiola, A. L., & Moreira, V. E. M. (2019). Análise da interface do jogo Persona 5 [Abstrak]. *9º Congresso Internacional de Design da Informação*. Blucher Proceedings. https://proceedings.blucher.com.br/article-details/anlise-da-interface-do-jogo-persona-5-33603

Source Gaming. (2016, 24 November). *The aims of UI – Sakurai's Famitsu column vol. 515* [Terjemahan kolom *Famitsu* 6 Oktober 2016]. https://sourcegaming.info/2016/11/24/the-aims-of-ui-sakurais-famitsu-column-vol-515/

Webster, A. (2024, 7 Oktober). Persona director says making beautiful menus is "actually really annoying". *The Verge*. https://www.theverge.com/2024/10/7/24262357/persona-metaphor-menu-design

Wen, J. (2017, 27 April). *The UI design of Persona 5*. https://jiaxinwen.wordpress.com/2017/04/27/the-ui-design-of-persona-5/

Wong, A. (2017, 13 November). Atlus reveals the design secrets behind Persona 5's distinctive UI. *Siliconera*. https://www.siliconera.com/atlus-reveals-design-secrets-behind-persona-5s-distinctive-ui/

**Catatan akses arsip:** Persona Central (panel 2017 & wawancara 2016) diakses melalui Wayback Machine (tangkapan 4 Oktober 2026); Eurogamer (2017) melalui Wayback Machine; Olszewska (2022) melalui Wayback Machine; Push Square melalui Wayback Machine (tangkapan 17 Januari 2025); Kotaku melalui Wayback Machine (tangkapan 7 Oktober 2024); Reddit melalui Wayback Machine.

---

## 11. Pengungkapan penggunaan AI

Dokumen riset ini disusun oleh agen AI (DeepSeek V4.1 Flash melalui OpenCode) dengan bantuan pencarian web, pengambilan halaman, arsip Wayback, dan ekstraksi PDF. Semua sumber yang dikutip berasal dari materi publik yang dapat diakses pada 24 Desember 2026; tidak ada wawancara atau pengujian langsung terhadap gim. Ringkasan, sintesis, perhitungan rasio kontras, dan rekomendasi merupakan interpretasi AI atas sumber-sumber tersebut. Klaim yang ditandai [T1]/[T2] diverifikasi dari teks sumber; klaim yang hanya tersedia sebagai cuplikan ditandai di §3 dan §9. Pembaca yang membutuhkan kepastian untuk klaim desain resmi sebaiknya memeriksa sendiri tautan sumber primer.

---

## 12. Catatan status implementasi (pascariset)

**Ditambahkan 24 Desember 2026, diperbarui 26 Desember 2026.** Bagian 1–11 di atas dipertahankan sebagai potret riset dan audit sebelum implementasi; angka serta temuan lama (misalnya `#E60012` di §4.2 dan §6) sengaja tidak ditulis ulang. Perubahan berikut diterapkan sejak versi `1.2.0` dan dirilis bersama tema versi `1.3.0` (perbaikan kontrol pemutar di v1.2.1, perbaikan chip filter di v1.2.2 dan v1.3.0, gimik serta animasi baru di v1.3.0):

- **P0 — palet dan kontras.** Crimson dasar diselaraskan ke `#E52823` (Style Guide 2016) di `color.ini`, `PALETTE`/`hexToRgb` pada `theme.js`, token `user.css`, ketiga SVG wallpaper, dan kursor bintang. Teks aksen kecil di permukaan gelap memakai `#FF2B3A` (atau `button-active` yang diterangkan saat Album colors aktif), teks kecil di atas blok crimson memakai hitam `#000000` (4,66:1), teks merah di atas kertas memakai `--p5-red-deep: #A81A18` (6,49:1), dan judul lagu aktif tetap berwarna kertas dengan tulang crimson serta ikon pemutar merah terang. Tanggal/kicker dialog dan label sekunder dicerahkan; kontrak tipografi, token hierarki (`--p5-fg-1/2/3`), token gerak (`--p5-snap`, `--p5-slash`, `--p5-ambient`), dan menu konteks tanpa animasi masuk ditambahkan.
- **P1 — judul surat tebusan.** Judul rak/halaman pendek (maksimal empat kata dan 28 karakter, teks polos tanpa anak elemen) mendapat satu huruf terbalik dalam kotak per kata, kemiringan potongan kertas deterministik, dan campuran huruf serif; teks asli tetap tersedia lewat `aria-label`, sedangkan judul panjang, nomor versi, dan judul dengan elemen interaktif dilewati. Pengamat mutasi memproses ulang judul baru dan mendeteksi penanda basi bila React mengganti isi judul.
- **P1 — garis pemandu putih.** Satu elemen `#p5-guide-line` (hanya `transform`/`opacity`, 240 ms, `pointer-events: none`) melintas saat navigasi (`Spicetify.Platform.History`, `hashchange`, `popstate`), ganti wallpaper, banner lagu, dan dialog What's new.
- **P2-1 — Comfort mode.** Sakelar menu tersimpan di `persona5:comfort` (`body.p5-comfort`): mengembalikan judul polos, mematikan banner, efek ketik, garis pemandu, dan hiasan miring, serta mencerahkan teks sekunder (`#d9d0cc`, sekitar 13:1). Palet utama tidak berubah.
- **Pemolesan kecil.** Preferensi `prefers-reduced-motion` dipantau langsung lewat `matchMedia`, teks kalender dan catatan rilis mengikuti bahasa antarmuka (`en`/`id`), versi naik ke `1.3.0`, dan README Inggris/Indonesia diperbarui.
- **Gimik dan animasi baru (v1.3.0).** Semuanya orisinal, hanya memakai `transform`/`opacity`/`clip-path`, dan dimatikan di mode Comfort maupun `prefers-reduced-motion` (baik lewat CSS maupun penjaga JS `reduceMotion || comfortOn || document.hidden`):
  - **Percikan klik** — `pointerdown` kiri (atau sentuhan) membuat elemen `.p5-spark` berisi bintang crimson dan garis putih di posisi kursor, berumur ±0,5 detik dengan batas 78 ms antar-percikan, lalu dihapus otomatis.
  - **Kilau kartu sampul** — `::after` pada `.main-cardImage-imageWrapper` menyapu gradien diagonal kertas/crimson saat hover atau fokus di dalam kartu.
  - **Rentetan huruf surat tebusan** — tiap `.p5-rl` mendapat `--p5-rl-i` berurutan dan animasi `p5-rl-in` (0,34 detik, jeda 16 ms per huruf, dibatasi 18) saat judul pertama dihias.
  - **Sentakan kalender** — saat menit berganti, `updateCalendar()` menambahkan `.p5-tick` pada `#p5-calendar` sehingga label waktu beranimasi `p5-time-tick`, lalu kelas dilepas setelah `animationend`.
  - **Cut-in rahasia `p5`** — ketikan `p` lalu `5` di luar input/textarea/select/contenteditable (tanpa Ctrl/Alt/Meta) memicu `#p5-steal` (pita miring **TIME TO STEAL / TAKE YOUR HEART**, ±2,2 detik) plus garis pemandu; buffer diabaikan saat fokus di kolom teks.
  - **Garis pemandu saat play/pause** — klik pada tombol play/pause (selector `data-testid` dan kelas play Spotify) juga memanggil `playSlash()`, sehingga tebasan terasa saat musik mulai/berhenti.
- **Perbaikan chip filter (v1.2.2, disempurnakan di v1.3.0).** Dari bundle Spotify nyata (`dwp-home-chips-row`), Encore merender `div[data-carousel-item] > button[data-encore-id="chip"] > span.legacy-chip__inner`. Untuk sub-chip, pembungkus diberi `margin-inline-start: calc(-1 * var(--secondary-chip-overlap, 48px))` dan tombolnya memakai `padding-inline-start: 48px` plus gradien `linear-gradient(to right, transparent, transparent 22px, var(--background-tinted-base) 48px, …)`; itulah yang membuat **Following** di bawah **Podcasts** tampak menempel/menyatu dan menampilkan setengah gradien. Di v1.2.2 lapisan `span`/`chip__inner` dinetralkan (latar transparan, radius 0, tanpa border/bayangan); di v1.3.0 margin negatif pembungkus dan padding kiri tombol di-reset ke 0, `padding-inline-start` inner dikembalikan ke 12 px, `background-image` tombol dihapus, dan chip terpilih dikenali dari `aria-checked="true"`, `[class*="chip--selected"]`, `[data-selected="true"]`, `:has([class*="chip__inner--selected"])`, serta `.main-home-filterChipsSectionActive`. Chip induk dan sub-chip kini menjadi ubin kotak terpisah; chip tidak terpilih memakai latar kertas tipis dan hover kotak, chip terpilih crimson dengan teks tinta gelap.
- **Perbaikan kontrol pemutar (v1.2.1).** Lapisan `span` Encore di dalam tombol (ButtonInner/IconWrapper) dinetralkan agar ubin play/pause tetap kotak tanpa lingkaran putih; wrapper `.main-playButton-PlayButton` tidak lagi menggandakan bayangan; sebelumnya/berikutnya memakai warna kertas; shuffle/repeat dipaksa terbaca saat nonaktif (mengatasi peredupan Spotify), berubah `#FF2B3A` dengan garis indikator saat aktif; ikon kontrol diseragamkan 16 px (play 18 px) dengan `fill: currentColor`; tombol sekunder memakai latar hover kotak dan state tekan, sementara tombol yang benar-benar nonaktif tetap diredupkan.

Validasi v1.3.0 dilakukan dengan harness DOM tiruan di Chromium headless (72 pemeriksaan lulus) dan pratinjau mock, termasuk model DOM chip Spotify nyata untuk baris induk dan sub-chip, **bukan** aplikasi Spotify sungguhan; perilaku terhadap markup Spotify nyata dan pembaruan di masa depan masih belum terverifikasi.

### Iterasi v1.4.0 — bidang besar, bukan efek di setiap panel

- **Hierarki dulu.** Semburat marun dikurangi dengan panel nyaris legap. Merah menandai pilihan dan aksen utama; putih gading membingkai pencarian dan pemutar. Bidang diagonal terbesar pindah ke wallpaper dan poster khusus mock. Jenis, ukuran, dan sudut huruf tidak lagi dibedakan per karakter.
- **Acuan Royal, bukan replika.** Prinsip kenyamanan yang dibahas pengembang [T1] diterapkan pada kepala pustaka: judul tegak tidak bergeser saat disorot, tombol konsisten, dan potongan diagonal hanya mengenai aksen dekoratif. Emas `#FFC761` pada kalender, kontrol pustaka, dan label pembaruan adalah pilihan desain tema, bukan warna baku Royal. Kontras emas dengan hitam tinta `#0B0A0C` adalah 12,79:1. Basis crimson tetap berasal dari panduan promosi gim dasar [T2].
- **Aksen judul dikendalikan.** Hiasan kliping kini satu potongan per kata, dengan merah hanya pada kata terakhir. Kata muncul berurutan dengan jeda 42 ms. Judul panjang, judul berisi elemen anak, dan judul dengan label aksesibel bawaan tetap tidak disentuh. Comfort mode dan `prefers-reduced-motion` tetap menampilkan judul polos dan menahan animasi dekoratif.
- **Kontras status.** Baris lagu aktif memakai teks dan ikon hitam di atas `#E52823` (4,66:1), menggantikan label putih dan ikon merah pada revisi sebelumnya. Saat baris disorot, latar beralih ke putih gading. Logika pemilihan ARIA dan pemisahan sub-chip dipertahankan.
- **Sampul bukan placeholder.** Empat [ilustrasi SVG orisinal](../preview/covers) memiliki konsep berbeda: poster gig, lounge tengah malam, kolase amplop, dan kereta malam. Sampul dan poster unggulan hanya ada di mock; tidak mengganti konten Spotify dan tidak memakai aset resmi gim.

Validasi prototipe awal v1.4.0 (sebelum [iterasi interaksi Royal](royal-interaksi.id.md)): 98 pemeriksaan mock Chromium, termasuk geometri dan fokus keyboard pada kepala pustaka dengan lebar sisi 300, 210, dan 64 px. Pratinjau diperiksa pada 1440×900, 880×700, dan 720×450. Hasil ini bukan verifikasi visual aplikasi Spotify desktop.
