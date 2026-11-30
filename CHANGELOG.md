# Changelog

Semua perubahan penting pada proyek **PintarHitung — Tutor Matematika SD** dicatat di berkas ini.

## [0.9.0] - 2026-11-30

### Ditambahkan
- **5 Pelajaran Baru (Pelajaran 17–21) untuk Bab 2 Subbab B (Hal. 84–88) & Bab 3: Operasi Hitung Ratusan (Hal. 101–109)**:
  - **Pelajaran 17 (`pola-bilangan-membesar-mengecil`)** — *Bab 2 (Hal. 84–87)*: Menentukan aturan pola bilangan membesar (`+4`, `+3`, `+5`, panen stroberi Amir `+6`) dan pola bilangan mengecil (`−6`, `−7`).
  - **Pelajaran 18 (`pola-bilangan-genap-ganjil`)** — *Bab 2 (Hal. 88)*: Mengenal pola bilangan asli, genap, dan ganjil (*Smart MATIKA*) serta tantangan kartu pola (*Ruang Bermain*).
  - **Pelajaran 19 (`penjumlahan-ratusan`)** — *Bab 3 (Hal. 101–105)*: Penjumlahan bilangan cacah ratusan (< 1.000) tanpa menyimpan (`534 + 245`), menyimpan 1 kali, menyimpan 2 kali (`294 + 327 = 621`), dan sifat komutatif.
  - **Pelajaran 20 (`pengurangan-ratusan`)** — *Bab 3 (Hal. 105–107)*: Pengurangan bilangan cacah ratusan tanpa meminjam (`750 − 240`, `336 − 215`), meminjam 1 kali, hingga meminjam 2 kali (`512 − 387 = 125`).
  - **Pelajaran 21 (`nilai-hilang-ratusan`)** — *Bab 3 (Hal. 107–109)*: Menentukan nilai yang belum diketahui (`□`, `___`, `...`) hingga ratusan beserta soal *Ayo, Berpikir Kritis* dan cerita Aktivitas Mandiri 3.2.
- **Audit & Integrasi 14 Halaman Buku Baru (`src/domain/curriculum.ts`)**: Memperluas Panduan Buku menjadi **61 halaman terurut** (`Bab 1: 38 hal.`, `Bab 2: 14 hal.`, `Bab 3: 9 hal.`), mengabaikan 6 foto duplikat (Hal. 83 & 5 duplikat Hal. 84–88), memutar otomatis Hal. 101 (`-90°`), serta mencatat bahwa Hal. 89 belum tersedia.
- **Visualisasi Pola Bilangan & Aritmetika 3 Angka Menyimpan/Meminjam 2 Kali (`PatternVisual.tsx`, `QuestionCard.tsx`)**: Menambahkan varian `number-sequence` beserta 4 preset `PatternExplorer` baru, indikator simpanan ganda (`+1` puluhan & ratusan), serta uraian peminjaman ganda (`400 + 100 + 12` untuk `512 − 387`).
- **Kuis Bab 3, Perluasan Kuis Bab 2, 5 Lencana & 5 Tips Harian Baru**: Menambahkan **Kuis Tantangan Bab 3 (6 soal)**, memperluas **Kuis Bab 2** menjadi **10 soal**, menambah 5 lencana baru (total 24), dan menambah 5 Tips Belajar Harian baru (total 26).
- **ADR-0010**: Menambahkan `docs/adr/0010-bab2-pola-bilangan-bab3-operasi-ratusan-and-chapter-grouping.md`.

### Diubah
- **Pengelompokan Tampilan Per Bab (`HomeDashboard`, `QuizCenter`, `ParentDashboard`, `TextbookPageGuide`)**: Menata seluruh pelajaran, kuis per pelajaran, dan kompetensi orang tua ke dalam blok kelompok **Bab 1**, **Bab 2**, dan **Bab 3** lengkap dengan tajuk bab, ringkasan progres per bab, tombol kuis bab langsung, dan tab filter Bab 3.
- **Pengujian Unit**: Memperluas `curriculum.test.ts`, `questionGenerator.test.ts`, `adaptiveEngine.test.ts`, dan `dailyTips.test.ts` untuk 3 Bab, 61 halaman buku, 21 pelajaran, 24 lencana, dan 26 tips harian.

## [0.8.0] - 2026-11-30

### Ditambahkan
- **4 Pelajaran Baru (Pelajaran 13–16) untuk Hal. 58–59 & Bab 2: Pola Gambar (Hal. 75–83)**:
  - **Pelajaran 13 (`kalimat-matematika-hilang`)** — *Bab 1 (Hal. 58–59)*: Mencari nilai yang belum diketahui pada penjumlahan dan pengurangan (`a + ... = c`, `... + b = c`, `a − ... = c`) lengkap dengan visual persamaan & petunjuk operasi kebalikan (`missingValueVisual`).
  - **Pelajaran 14 (`pola-warna-bentuk`)** — *Bab 2 (Hal. 75–76)*: Mengenal pola warna dan bentuk berulang (Gambar 2.1, Aktivitas 2.1, Latihan 2.1).
  - **Pelajaran 15 (`pola-membesar-mengecil`)** — *Bab 2 (Hal. 77–79)*: Mengamati dan menyusun pola ukuran membesar & mengecil (kubus, segitiga, dan 5 tabung Contoh 2.1).
  - **Pelajaran 16 (`pola-bertambah-berkurang`)** — *Bab 2 (Hal. 80–83)*: Menemukan aturan pola jumlah bertambah & berkurang (topi `+3`, telur `−3`, semangka `−2`, kotak biru Asesmen 2.1, serta petak oranye/hijau).
- **Laboratorium & Visualisasi Pola SVG (`src/components/PatternVisual.tsx`)**: Menyediakan `PatternVisual` (5 varian: urutan bentuk/warna, ukuran, kelompok benda, kuadran kotak biru, petak bertumbuh) dan `PatternExplorer` interaktif dengan tombol buka jawaban pola dan suara bahasa Indonesia.
- **Pengurutan 11 Foto Buku Baru & Perbaikan Orientasi Hal. 58 (`src/domain/curriculum.ts`)**: Memperluas Panduan Buku menjadi **47 halaman terurut** (`Bab 1: 38 hal.`, `Bab 2: 9 hal.`) serta memutar otomatis foto Hal. 58 (`-90°`) agar tampil tegak dan jelas.
- **Kuis Bab 2, 4 Lencana Baru & 4 Tips Harian Baru**: Menambahkan **Kuis Tantangan Bab 2 (6 soal)** mendampingi **Kuis Bab 1 (13 soal)**, 4 lencana baru (total 19), serta 4 Tips Belajar Harian baru (total 21).
- **ADR-0009**: Menambahkan `docs/adr/0009-bab2-pola-gambar-and-tablet-first-ux.md`.

### Diubah
- **Desain Responsif Tablet-First (`TopNav`, `HomeDashboard`, `LessonWorkspace`, `TextbookPageGuide`, `QuizCenter`, `QuestionCard`, `ParentDashboard`)**:
  - Menambahkan bilah navigasi bawah zona ibu jari pada ponsel & tablet portrait (`< lg`) serta navigasi atas 3-zona pada tablet landscape & desktop (`lg+`).
  - Mengaktifkan tata letak 2-kolom (`md:grid-cols-12` / `md:grid-cols-2`) mulai layar tablet 768px, filter bab interaktif di seluruh halaman utama, rel halaman horizontal *snap-scroll* pada Panduan Buku, serta tombol pilihan (`min-h-[64px]`) dan papan angka sentuh (`min-h-[52px]`) yang ergonomis.

## [0.7.0] - 2026-11-30

### Ditambahkan
- **Penanda Pembaruan & Rentang Halaman Pelajaran (`HomeDashboard`, `LessonWorkspace`, `QuizCenter`)**: Menambahkan label rentang halaman buku (`Hal. 4–6` s.d. `Hal. 55`) pada seluruh 12 pelajaran serta penanda **Diperbarui** beserta catatan singkat pada **Pelajaran 08–12** agar pembaruan materi langsung terlihat jelas.
- **Sinkronisasi Kuis ke Statistik Topik (`applyQuizRecordsToTopics`)**: Menyinkronkan jawaban kuis per pelajaran maupun Kuis Bab 1 ke akurasi, jumlah percobaan, dan penyesuaian kesulitan adaptif di Portal Orang Tua.
- **Reset Otomatis Target Harian (`lastActiveDate`)**: Menghitung ulang `todayQuestionsSolved` ke `0` secara otomatis saat berganti hari kalender.
- **Pengujian Unit & ADR-0008**: Menambahkan tes penanda pelajaran & kutipan Hal. 53 di `curriculum.test.ts`, tes `applyQuizRecordsToTopics` & `getLocalDateKey` di `adaptiveEngine.test.ts`, serta `docs/adr/0008-lesson-update-markers-and-review-fixes.md`.

### Diperbaiki
- **Visual Susun Pendek Hasil ≥ 100 (`QuestionCard`)**: Memperbaiki kolom ratusan pada penjumlahan dua bilangan 2 angka yang hasilnya ≥ 100 (seperti `28 + 79 = 107` dan `71 + 29 = 100`) agar digit ratusan tampil utuh.
- **Visual Susun Panjang Pengurangan Meminjam 3 Angka (`QuestionCard`)**: Menampilkan uraian peminjaman puluhan (`300 + 50 + 12` pada `362 − 147`) saat panduan dibuka.
- **Penyelarasan Teks Hal. 53 & Beranda**: Menyelaraskan kutipan *Ayo, Berpikir Kritis* Hal. 53 sesuai foto buku serta memperbarui deskripsi hero beranda dan pesan umpan balik jawaban salah agar mencakup penjumlahan dan pengurangan.

## [0.6.1] - 2026-11-30

### Diperbaiki
- **Pemetaan Foto Hal. 41, 47, dan 49 (`src/domain/curriculum.ts`)**: Memperbaiki pertukaran berkas foto pada halaman Tabel 1.6 (Hal. 41), Contoh Soal 1.7 & Latihan 1.10 (Hal. 47), serta lanjutan Asesmen 1.5 (Hal. 49) agar setiap foto sesuai dengan penjelasannya.
- **Kartu Visual Pengurangan Hal. 55**: Mengurutkan ulang `demoNumbers` halaman 55 menjadi `[56, 38, 18, 16]` sehingga kartu ringkasan di `TextbookPageGuide` dan `LessonWorkspace` menampilkan `56 − 38 = 18` dengan benar.

### Ditambahkan
- **Validasi Regresi Pemetaan & Persamaan (`src/domain/curriculum.test.ts`)**: Menambahkan pemeriksaan keunikan seluruh `imagePath` halaman buku serta ketepatan persamaan pada kartu ringkasan visual.
- **ADR-0007**: Menambahkan `docs/adr/0007-fix-textbook-photo-mapping-and-preview-equation.md`.

## [0.6.0] - 2026-11-30

### Ditambahkan
- **5 Pelajaran Baru Bab 1 (Pelajaran 08 – 12) untuk Materi Hal. 40 – 55**:
  - **Pelajaran 08 (`penjumlahan-tanpa-menyimpan`)**: Penjumlahan bersusun panjang dan pendek tanpa menyimpan (Latihan 1.8 & Asesmen 1.5 telur Pak Rudi).
  - **Pelajaran 09 (`penjumlahan-menyimpan`)**: Penjumlahan dengan teknik menyimpan 1 puluhan (Gambar 1.7 `34 + 18 = 52`, Tabel 1.6, Contoh Soal 1.6, Aktivitas Mandiri 1.3, dan Latihan 1.9).
  - **Pelajaran 10 (`sifat-penjumlahan`)**: Sifat Komutatif, Asosiatif, Identitas Nol, dan Tertutup (jepit Dayu, Contoh Soal 1.7 karet gelang Anto, dan Latihan 1.10).
  - **Pelajaran 11 (`pengurangan-tanpa-meminjam`)**: Pengurangan bersusun panjang, bersusun pendek, dan cara samping (Gambar 1.8 naik bus `48 − 15 = 33`, Tabel 1.7, Aktivitas Kelompok 1.5, Contoh Soal 1.8 `56 − 44 = 12`, dan Latihan 1.11).
  - **Pelajaran 12 (`pengurangan-meminjam`)**: Pengurangan dengan teknik meminjam 1 puluhan (Gambar 1.9 lontong ibu Hana `56 − 38 = 18` & Tabel 1.8).
- **Visualisasi Bersusun & Input Aritmetika (`QuestionCard`)**:
  - Menambahkan kartu `additionVisual` (simpanan `+1`) dan `subtractionVisual` (penyesuaian puluhan/satuan saat meminjam, cara samping, serta susun panjang) beserta dukungan papan angka `addition-input` dan `subtraction-input`.
- **Panduan Buku Diperluas menjadi 36 Halaman (`Hal. 4 – 23 & 40 – 55`)**: Menambahkan foto Hal. 40–49 serta kartu ringkasan visual interaktif untuk Hal. 50–55.
- **5 Lencana & 5 Tips Belajar Baru**: Total 15 lencana pencapaian (*Penjumlah Rapi*, *Ahli Menyimpan*, *Master Sifat Hitung*, *Pengurang Cermat*, *Ahli Meminjam*) dan 17 Tips Belajar Harian.
- **ADR-0006**: Menambahkan `docs/adr/0006-add-addition-and-subtraction-hal-40-to-55.md`.

### Diubah
- **Kuis Tantangan Bab 1**: Diperluas menjadi 12 soal adaptif yang mencakup seluruh 12 pelajaran (`Pelajaran 01 – 12`).
- **Migrasi Penyimpanan Lokal (`src/domain/storage.ts`)**: Menambahkan penggabungan per-topik agar seluruh kunci pelajaran baru terinisialisasi aman di peramban yang sudah memiliki data lama.
- **Pengujian Unit**: Memperbarui `curriculum.test.ts`, `questionGenerator.test.ts`, `adaptiveEngine.test.ts`, dan `dailyTips.test.ts` untuk seluruh 12 pelajaran, 36 halaman buku, dan 17 tips.

## [0.5.0] - 2026-11-30

### Ditambahkan
- **3 Pelajaran Baru Bab 1 (Pelajaran 05 – 07)**:
  - **Pelajaran 05 (`nilai-tempat-angka`)**: Menentukan Nilai Tempat & Nilai Angka (Tabel 1.3 `265`, uang `Rp1.000` Tabel 1.4, Latihan 1.3, dan Asesmen 1.2 *Mendaki Bukit*).
  - **Pelajaran 06 (`membandingkan-bilangan`)**: Membandingkan Bilangan `<`, `>`, `=` (Tomat `175` vs Wortel `112`, Contoh Soal 1.1, dan Latihan 1.4).
  - **Pelajaran 07 (`mengurutkan-bilangan`)**: Mengurutkan Bilangan Cacah (Aktivitas Kelompok 1.3 botol kacang/kerikil/kelereng serta soal urutan naik & turun).
- **Panduan Buku Lengkap 20 Halaman (`Hal. 4 – 23`)**: Menambahkan penjelasan per halaman, poin penting, dan angka interaktif untuk 12 foto halaman terbaru (Latihan 1.2, Asesmen 1.1, Subbab B, dan Subbab C).
- **Mode Soal Interaktif Baru (`QuestionCard`)**: Menambahkan Kartu Nilai Tempat, Kartu Perbandingan Berdampingan, dan papan sentuh **Urutkan Bilangan** untuk perangkat tablet beserta 3 langkah panduan tiap soal.
- **3 Lencana & 4 Tips Belajar Baru**: Menambahkan lencana *Detektif Nilai Tempat*, *Jago Bandingkan < > =*, dan *Pengurut Andal* (total 10 lencana) serta memperluas Tips Belajar Harian menjadi 12 tips.
- **ADR-0005**: Menambahkan `docs/adr/0005-expand-lessons-and-textbook-pages-12-to-23.md`.

### Diubah
- **Kuis Tantangan Bab 1**: Diperluas menjadi 10 soal adaptif yang mencakup seluruh 7 pelajaran (`Hal. 4 – 23`).
- **Pengujian Unit**: Memperluas `curriculum.test.ts`, `questionGenerator.test.ts`, `adaptiveEngine.test.ts`, dan `dailyTips.test.ts` untuk seluruh pelajaran dan halaman baru.

## [0.4.0] - 2026-11-30

### Diubah
- **Mulai Murni dari Bab 1 Pelajaran 01**: Mengatur ulang kondisi awal progres Nayra ke `0 XP`, `0%` penguasaan, seluruh topik dimulai pada Level 1 (*Dasar*), dan menaikkan kunci penyimpanan lokal ke `v2` agar sesi belajar dimulai bersih dari Pelajaran 01 (*Kubus Satuan & Nilai Tempat*).
- **Salinan Ramah Awal Baru**: Menyesuaikan tombol utama `HomeDashboard` menjadi **Mulai Bab 1 · Pelajaran 01** saat belum ada percobaan dan menambahkan ringkasan awal khusus di `ParentDashboard`.

### Ditambahkan
- **Tips Belajar Harian (`src/domain/dailyTips.ts`, `HomeDashboard`)**: Menampilkan saran matematika singkat khusus SD Kelas 3 (8 tips Bab 1 lengkap dengan contoh angka, pembacaan suara bahasa Indonesia, dan tombol **Tips Lainnya**) yang otomatis berganti setiap kali anak membuka aplikasi.
- **Pengujian Unit Tips Harian (`src/domain/dailyTips.test.ts`)**: Menambahkan 3 pengujian unit baru serta memperbarui `adaptiveEngine.test.ts` untuk kondisi awal bersih.
- **ADR-0004**: Menambahkan `docs/adr/0004-fresh-start-and-daily-learning-tips.md`.

## [0.3.0] - 2026-11-30

### Diubah
- **Nama Default Siswa**: Mengubah nama profil bawaan anak menjadi **Nayra** (termasuk migrasi aman dari nama bawaan lama di penyimpanan lokal).

### Ditambahkan
- **Efek Perayaan Confetti & Spanduk Animasi (`canvas-confetti` + `motion/react`)**: Memicu animasi confetti warna-warni dan spanduk perayaan `CelebrationOverlay` secara otomatis saat siswa membuka lencana baru atau meraih skor kuis sempurna 100%, dengan dukungan `prefers-reduced-motion`.
- **Logika & Unit Test Perayaan (`src/domain/celebration.ts`, `src/domain/celebration.test.ts`)**: 4 pengujian unit baru memverifikasi deteksi lencana baru, skor 100%, dan kombinasi keduanya.
- **ADR-0003**: Menambahkan `docs/adr/0003-celebration-confetti-and-default-profile.md`.

## [0.2.0] - 2026-11-30

### Ditambahkan
- **Penjelasan Buku Per Halaman Berurutan (`Hal. 4 – 11`)**: Menambahkan komponen `TextbookPageGuide` dan struktur data `ORDERED_TEXTBOOK_PAGES` yang menyajikan foto halaman asli, penjelasan bahasa Indonesia ramah anak, 3 poin inti, audio pengucapan, serta contoh bilangan interaktif untuk setiap halaman dari Hal. 4 sampai Hal. 11.
- **Laci Referensi Buku Diperkaya (`LessonWorkspace`)**: Menampilkan penjelasan dan poin inti halaman berdampingan dengan foto buku saat siswa membuka referensi halaman di dalam pelajaran.
- **Pengujian Unit Urutan Halaman (`src/domain/curriculum.test.ts`)**: Memastikan kedelapan halaman tersusun tepat `4..11` dengan penjelasan, poin inti, contoh bilangan, dan tautan aset lengkap.
- **ADR-0002**: Menambahkan `docs/adr/0002-page-by-page-textbook-guide.md`.

## [0.1.0] - 2026-11-30

### Ditambahkan
- **Kurikulum Matematika SD Kelas III (Bahasa Indonesia)** untuk Bab 1 *Bilangan Cacah Sampai dengan 1.000* berdasarkan 8 halaman buku teks:
  - Pelajaran 01: Kubus Satuan & Nilai Tempat (Jembatan Ilmu 75 m & 150 m, Perpustakaan Dayu, Aktivitas 1.1 hingga 1.000).
  - Pelajaran 02: Membaca Bilangan Cacah (Tabel 1.1, aturan khusus seratus/belasan/nol, dan Latihan 1.1).
  - Pelajaran 03: Menulis Lambang Bilangan (Peternakan Bebek Kakek Amir, Aktivitas 1.2, Tabel 1.2, papan angka sentuh tablet).
  - Pelajaran 04: Bentuk Pendek, Panjang & Tulisan (Smart MATIKA Hal. 11 & soal berpikir kritis).
- **Lab Kubus Satuan Interaktif (`BaseTenBlocks`)**: Manipulatif visual ratusan, puluhan, dan satuan dengan tombol sentuh tablet, uraian langsung, serta tombol baca suara bahasa Indonesia (`id-ID`).
- **Panduan Langkah demi Langkah (`QuestionCard`)**: Petunjuk 3 tahap progresif yang terbuka otomatis saat jawaban keliru atau saat diminta siswa, menyorot nilai tempat terkait.
- **Mesin Kesulitan Adaptif (`adaptiveEngine`)**: Penyesuaian otomatis 3 tingkat (*Dasar*, *Menengah*, *Tantangan*) berdasarkan performa siswa secara real-time.
- **Gamifikasi & Papan Peringkat (`LeaderboardView`)**: Sistem XP, Bintang, Runtunan Benar, Gelar Level, 7 Lencana pencapaian, penyuntingan profil siswa, dan papan peringkat kelas (Minggu Ini & Semua Waktu).
- **Kuis Setelah Pelajaran & Kuis Bab 1 (`QuizCenter`)**: Evaluasi 5 soal per pelajaran dan 8 soal tantangan Bab 1 dengan ulasan jawaban lengkap.
- **Portal Orang Tua (`ParentDashboard`)**: Ringkasan penguasaan materi, akurasi, pengaturan target harian, penyesuaian level manual, saran pendampingan di rumah, dan riwayat aktivitas tersimpan di `localStorage`.
- **Kerangka Unit Test (`src/domain/*.test.ts`)**: 14 pengujian otomatis berbasis `node:test` dan `tsx` (`npm test`).
- **Dokumentasi Arsitektur**: Menambahkan `docs/adr/0001-architecture-and-adaptive-tutor.md`.

### Disempurnakan
- Tata letak panel kontrol `+`/`−` pada `BaseTenBlocks` dirapikan ke baris bawah tiap nampan nilai tempat agar label ratusan/puluhan/satuan tetap terbaca dalam satu baris di layar desktop dan tablet.
- Menambahkan pratinjau langsung **Kotak Nilai Tempat** (*Ribuan / Ratusan / Puluhan / Satuan*) pada soal menulis lambang bilangan sesuai Aktivitas Kelompok 1.2 (Hal. 9).
- Menambahkan `aria-label` spesifik pada setiap tombol pelajaran, kuis, dan pengatur level adaptif, serta memperbaiki pembungkusan teks pada kartu mata pelajaran di layar seluler.

