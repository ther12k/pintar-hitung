# ADR-0009: Penambahan Pelajaran Hal. 58–59 & Bab 2 (Pola Gambar Hal. 75–83) serta Desain Responsif Tablet-First

- **Tanggal**: 2026-11-30
- **Status**: Diterima

## Konteks

Pengguna mengunggah 11 foto halaman buku teks Matematika SD/MI Kelas III secara acak (`1000542654` s.d. `1000542665` dan `photo.jpg`) yang mencakup dua bagian kurikulum:

1. **Penutup Bab 1 (Hal. 58–59)**: *Kalimat Matematika* — mencari nilai yang belum diketahui pada penjumlahan dan pengurangan (`a + ... = c`, `... + b = c`, `a − ... = c`), di mana foto Hal. 58 terpotret mendatar (landscape).
2. **Bab 2: Pola Gambar dan Bilangan — Subbab A. Pola Gambar (Hal. 75–83)**: *Jembatan Ilmu* krayon, pola warna & bentuk (Gambar 2.1), pola ukuran membesar & mengecil (Aktivitas 2.1 & Contoh 2.1 tabung), serta pola jumlah bertambah & berkurang (Contoh 2.2 topi/telur, Latihan 2.1, Asesmen 2.1).

Selain penambahan materi, anak sekolah dasar paling sering belajar menggunakan **tablet (portrait 768×1024 dan landscape 1024×768)** sehingga tata letak antarmuka perlu dioptimalkan untuk ergonomi sentuh tablet-first.

## Keputusan

1. **Pengurutan Otomatis 11 Foto & Rotasi Tegak Hal. 58**:
   - Memetakan ke-11 foto berdasarkan isi konten dan nomor halaman buku menjadi urutan menaik **47 halaman** (`Hal. 4–23`, `Hal. 40–55`, `Hal. 58–59` pada `bab-1`; `Hal. 75–83` pada `bab-2`).
   - Menambahkan properti opsional `imageRotation?: 0 | -90 | 90` pada `TextbookPageRef` dan menandai Hal. 58 dengan `-90` agar tampil tegak (`-rotate-90` dalam bingkai `aspect-[3/4]`) baik di `TextbookPageGuide` maupun pratinjau halaman di `LessonWorkspace`.

2. **4 Pelajaran Baru (Pelajaran 13–16) & Arsitektur Multi-Bab (`ChapterId`)**:
   - Memperkenalkan `ChapterId = 'bab-1' | 'bab-2'` dan `CHAPTERS` di `src/domain/curriculum.ts`.
   - Menambahkan **Pelajaran 13 (`kalimat-matematika-hilang`)** di Bab 1 serta **Pelajaran 14 (`pola-warna-bentuk`)**, **Pelajaran 15 (`pola-membesar-mengecil`)**, dan **Pelajaran 16 (`pola-bertambah-berkurang`)** di Bab 2 dengan penanda **`Materi Baru`**.
   - Membuat komponen SVG interaktif `PatternVisual` & `PatternExplorer` (`src/components/PatternVisual.tsx`) agar setiap slide Bab 2 dan soal latihan/kuis menampilkan ilustrasi pola vektor yang tajam (urutan warna/bentuk, skala ukuran, kelompok benda, kuadran kotak biru, dan petak oranye/hijau) alih-alih kubus base-10.
   - Menambahkan kartu `missingValueVisual` di `QuestionCard` dengan pengungkapan *Langkah Kebalikan* saat panduan dibuka.
   - Memperluas Kuis Tantangan menjadi dua tantangan bab terpisah: **Kuis Bab 1 (13 soal)** dan **Kuis Bab 2: Pola Gambar (6 soal)**, plus 4 lencana baru (total 19) dan 4 Tips Belajar Harian baru (total 21).

3. **Desain Responsif Tablet-First (`md` / `lg`)**:
   - **Navigasi Zona Ibu Jari (`TopNav`)**: Pada layar `< lg` (ponsel & tablet portrait), navigasi utama dipindahkan ke bottom dock yang nyaman dijangkau ibu jari (`h-14 sm:h-16`) sambil menjaga header atas tetap ringkas (`pb-24 lg:pb-12` pada konten utama). Pada `lg+` (tablet landscape & desktop), navigasi 3-zona tampil utuh di bilah atas.
   - **Tata Letak Dua Zona di Tablet (`md:grid-cols-12`)**: `HomeDashboard`, `LessonWorkspace` (Slide Materi + Laboratorium Kubus/Pola), `TextbookPageGuide` (Foto Buku + Penjelasan), dan `QuizCenter` (Kartu Bab 1 & Bab 2 berdampingan) aktif terbelah dua mulai breakpoint `md` (768px).
   - **Filter Bab & Rel Halaman Geser**: Menambahkan tab filter bab interaktif di Beranda, Panduan Buku, Kuis, dan Portal Orang Tua, serta rel horizontal *snap-scroll* untuk 47 halaman buku.
   - **Target Sentuh Ergonomis**: Memperbesar tombol pilihan soal (`min-h-[64px]`) dan papan angka cepat (`min-h-[52px]`).

## Konsekuensi

- Progres lama Nayra di `localStorage` tetap aman karena `storage.ts` otomatis menggabungkan 4 topik baru ke `progress.topics`.
- Seluruh 16 pelajaran, 47 halaman buku, 19 lencana, 21 tips harian, dan generator soal Bab 1 & Bab 2 tervalidasi penuh melalui unit test `npm test`.
