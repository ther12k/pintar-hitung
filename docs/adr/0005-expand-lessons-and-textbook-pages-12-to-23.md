# ADR-0005: Penambahan Pelajaran 05–07 & Panduan Buku Halaman 12–23

- **Status**: Diterima
- **Tanggal**: 2026-11-30
- **Konteks**:
  Pengguna mengunggah 12 foto halaman buku matematika SD Kelas III lanjutan (**Hal. 12 – Hal. 23**) yang memuat Latihan 1.2, Asesmen 1.1, Subbab B (*Menentukan Nilai Tempat Bilangan Cacah*), Aktivitas Mandiri 1.2 (uang Rp1.000), Latihan 1.3, Asesmen 1.2 (*Mendaki Bukit*), serta Subbab C (*Membandingkan dan Mengurutkan Bilangan Cacah*, Contoh Soal 1.1, Latihan 1.4, dan Aktivitas Kelompok 1.3).

## Keputusan Arsitektur

1. **Ekspansi Panduan Halaman Buku (`Hal. 4 – Hal. 23`)**:
   - Seluruh 12 foto baru ditambahkan ke `TEXTBOOK_PAGES` dan `ORDERED_TEXTBOOK_PAGES` secara berurutan ketat `page12` hingga `page23`, sehingga panduan buku kini mencakup 20 halaman berurutan dengan penjelasan ramah anak, 3 poin penting, contoh angka interaktif, dan tautan langsung ke pelajaran terkait.
   - Hal. 12–13 (Latihan 1.2) ditautkan ke Pelajaran 03 (`menulis-bilangan`), sedangkan Hal. 14–15 (Asesmen 1.1) ditautkan ke Pelajaran 01 (`kubus-nilai-tempat`).

2. **Tiga Pelajaran Baru (`Pelajaran 05 – 07`)**:
   - **Pelajaran 05 (`nilai-tempat-angka`)**: Membahas perbedaan nilai tempat (*Ribuan, Ratusan, Puluhan, Satuan*) dan nilai angka dari Tabel 1.3 (`265` langkah Fatma), Tabel 1.4 (`1.000`), Latihan 1.3, dan Asesmen 1.2.
   - **Pelajaran 06 (`membandingkan-bilangan`)**: Membahas perbandingan dua bilangan (`<`, `>`, `=`) dari kiri ke kanan lewat Gambar 1.3 (tomat `175` vs wortel `112`), Contoh Soal 1.1, dan Latihan 1.4.
   - **Pelajaran 07 (`mengurutkan-bilangan`)**: Membahas pengurutan bilangan dari paling sedikit maupun paling banyak lewat Aktivitas Kelompok 1.3 (`125`, `105`, `113`) serta cerita rak buku, kandang bebek, dan mendaki bukit.

3. **Komponen Interaktif Baru di `QuestionCard` & Kuis Bab 1**:
   - Menambahkan tampilan **Kartu Nilai Tempat** (`placeValueVisual`), **Perbandingan Berdampingan** (`compareVisual`), serta **Kartu Urut Sentuh** (`orderVisual`) yang memungkinkan siswa mengetuk bilangan berurutan pada tablet lengkap dengan tombol ulangi dan 3 langkah panduan adaptif.
   - Memperluas **Kuis Tantangan Bab 1** menjadi 10 soal adaptif lintas seluruh 7 pelajaran, menambahkan 3 lencana baru (total 10 lencana), dan memperkaya `DAILY_LEARNING_TIPS` menjadi 12 tips.

## Konsekuensi

- **Positif**: Seluruh materi Bab 1 dari halaman 4 hingga halaman 23 kini tercakup utuh dalam satu alur belajar progresif, tanpa memutus kompatibilitas penyimpanan lokal `v2` berkat penggabungan objek `topics` di `storage.ts`.
- **Trade-off**: Penambahan jumlah pelajaran dari 4 menjadi 7 memerlukan penyeimbangan tata letak kartu ganjil di `HomeDashboard` (`md:col-span-2` pada pelajaran ke-7) agar kisi tetap rapi di desktop dan tablet.
