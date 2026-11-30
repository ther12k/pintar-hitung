# ADR-0007: Koreksi Pemetaan Foto Hal. 41/47/49 & Kartu Persamaan Hal. 55

- **Status**: Diterima
- **Tanggal**: 2026-11-30
- **Konteks**:
  Hasil pemeriksaan visual foto halaman buku teks Hal. 40–49 di `/public/assets/aistudio/` dan verifikasi tampilan peramban menemukan dua ketidaksesuaian:
  1. Terjadi pertukaran 3 arah pada `imagePath` untuk `page41` (Tabel 1.6), `page47` (Contoh Soal 1.7 & Latihan 1.10), dan `page49` (Asesmen 1.5 no. 2–4).
  2. Urutan `demoNumbers` pada `page55` (`[56, 38, 16, 18]`) menyebabkan kartu ringkasan visual fallback di `TextbookPageGuide` dan `LessonWorkspace` menampilkan `56 − 38 = 16` alih-alih `56 − 38 = 18`.

## Keputusan Arsitektur

1. **Penyelarasan Pemetaan Foto Terverifikasi (`src/domain/curriculum.ts`)**:
   - `page41` diarahkan ke `WhatsApp_Image_2026-11-30_at_6.07.41_PM__1__222e6a25.jpeg` (Tabel 1.6 `34 + 18 = 52`).
   - `page47` diarahkan ke `WhatsApp_Image_2026-11-30_at_6.07.38_PM_ffa54ae5.jpeg` (Sifat Identitas, Contoh Soal 1.7, Latihan 1.10).
   - `page49` diarahkan ke `WhatsApp_Image_2026-11-30_at_6.07.37_PM_20a5581e.jpeg` (Asesmen 1.5 no. 2–4).

2. **Invarian Persamaan Kartu Visual & Validasi Unit (`curriculum.test.ts`)**:
   - Menyelaraskan `page55.demoNumbers` menjadi `[56, 38, 18, 16]` agar persamaan utama selalu terbaca `56 − 38 = 18`.
   - Menambahkan asersi uji otomatis di `src/domain/curriculum.test.ts` yang memastikan tidak ada `imagePath` duplikat antar halaman serta memverifikasi rumus `demoNumbers[0] - demoNumbers[1] === demoNumbers[2]` pada halaman ringkasan visual tanpa gambar.

## Konsekuensi

- **Positif**: Seluruh 30 foto halaman yang tersedia (`Hal. 4–23` dan `Hal. 40–49`) terhubung tepat ke penjelasannya masing-masing dan dilindungi tes regresi.
- **Catatan Kurikulum**: Halaman `Hal. 24–39` belum tersedia dalam aset foto sehingga daftar pelajaran tetap berurutan `Pelajaran 01–12` (`Hal. 4–23` lalu `Hal. 40–55`), dan foto `Hal. 50–55` masih menggunakan kartu ringkasan visual interaktif hingga foto halaman tersebut diunggah ke `/public/assets/aistudio/`.
