# ADR-0002: Penjelasan Buku Per Halaman Secara Berurutan (Hal. 4 – 11)

- **Status**: Accepted
- **Tanggal**: 2026-11-30
- **Konteks**: Siswa dan orang tua perlu memastikan seluruh 8 foto halaman buku teks Matematika SD Kelas III tersusun urut dari halaman 4 sampai 11 dan setiap halaman memiliki penjelasan ringkas dalam bahasa Indonesia yang mudah dipahami.

## Keputusan Arsitektur

1. **Struktur Data Terurut (`ORDERED_TEXTBOOK_PAGES`)**:
   - Memperluas tipe `TextbookPageRef` di `src/domain/types.ts` dengan properti `sectionLabel`, `explanation`, `keyPoints` (3 poin inti per halaman), `demoNumbers`, dan `relatedLessonId`.
   - Mengekspor `ORDERED_TEXTBOOK_PAGES` di `src/domain/curriculum.ts` dalam urutan pasti `[4, 5, 6, 7, 8, 9, 10, 11]` yang tervalidasi oleh pengujian unit `src/domain/curriculum.test.ts`.

2. **Komponen Penjelajah Halaman (`TextbookPageGuide`) & Integrasi Pelajaran**:
   - Menampilkan tab berurutan `Hal. 4` hingga `Hal. 11` di beranda (`HomeDashboard`) berisi foto halaman buku asli, penjelasan bahasa Indonesia ramah anak, tombol bacakan suara (`id-ID`), daftar poin penting, pemecah bilangan interaktif, dan tombol langsung menuju latihan materi halaman tersebut.
   - Memperbarui laci referensi buku di `LessonWorkspace` agar menampilkan penjelasan dan poin penting tiap halaman berdampingan dengan foto buku.

## Konsekuensi

- **Positif**: Orang tua dan siswa dapat mencocokkan materi aplikasi 1-banding-1 dengan halaman fisik buku (Hal. 4 s.d. 11) secara urut dan terverifikasi unit test.
