# Changelog

Semua perubahan penting pada proyek **PintarHitung — Tutor Matematika SD** dicatat di berkas ini.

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

