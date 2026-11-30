# ADR-0006: Penambahan Materi Penjumlahan & Pengurangan (Hal. 40–55, Pelajaran 08–12)

- **Status**: Diterima
- **Tanggal**: 2026-11-30
- **Konteks**:
  Pengguna menambahkan rangkaian halaman lanjutan Matematika SD/MI Kelas III:
  1. **Hal. 40–49**: Penjumlahan Tanpa Menyimpan (Latihan 1.8), Penjumlahan dengan Menyimpan (Gambar 1.7 taman bermain `34 + 18`, Tabel 1.6, Contoh Soal 1.6, Aktivitas Mandiri 1.3 kelereng Amir, Latihan 1.9), Sifat-Sifat Operasi Hitung Penjumlahan (Komutatif, Asosiatif, Identitas Nol, Tertutup, Contoh Soal 1.7 karet gelang Anto, Latihan 1.10), dan Asesmen 1.5 (Peternakan Telur Pak Rudi).
  2. **Hal. 50–55**: Subbab F Pengurangan Bilangan Cacah Sampai dengan 100 — Pengurangan Tanpa Meminjam (Gambar 1.8 naik bus `48 - 15 = 33`, Tabel 1.7, Aktivitas Kelompok 1.5 susun panjang/pendek/cara samping, Contoh Soal 1.8 `56 - 44 = 12`, Latihan 1.11) dan Pengurangan dengan Meminjam (Gambar 1.9 lontong ibu Hana `56 - 38 = 18`, Tabel 1.8).

## Keputusan Arsitektur

1. **Lima Pelajaran Baru (`Pelajaran 08 – 12`)**:
   - **Pelajaran 08 (`penjumlahan-tanpa-menyimpan`)**: Penjumlahan bersusun panjang & pendek tanpa menyimpan (Hal. 40, 48, 49).
   - **Pelajaran 09 (`penjumlahan-menyimpan`)**: Teknik menyimpan 1 puluhan ketika jumlah satuan ≥ 10 (`34 + 18 = 52`, Contoh 1.6, Latihan 1.9).
   - **Pelajaran 10 (`sifat-penjumlahan`)**: Identifikasi dan penerapan sifat Komutatif, Asosiatif, Identitas, dan Tertutup pada penjumlahan.
   - **Pelajaran 11 (`pengurangan-tanpa-meminjam`)**: Pengurangan cara susun panjang, susun pendek, dan cara samping (Hal. 50–54, Latihan 1.11).
   - **Pelajaran 12 (`pengurangan-meminjam`)**: Teknik meminjam 1 puluhan (= 10 satuan) dengan penyesuaian angka puluhan atas (Hal. 55, `56 - 38 = 18`).

2. **Visual Interaktif Aritmetika & Penanganan Gambar Opsional (`QuestionCard` & `TextbookPageGuide`)**:
   - Menambahkan `additionVisual` (`susun-panjang`, `susun-pendek` dengan lencana simpanan `+1`, dan `sifat`) serta `subtractionVisual` (`susun-panjang`, `susun-pendek` dengan indikator pinjam coretan puluhan + `+10` satuan, dan `cara-samping`).
   - Menjadikan `TextbookPageRef.imagePath` opsional (`string | undefined`): halaman Hal. 4–23 dan 40–49 menampilkan foto buku lokal di `/public/assets/aistudio/`, sedangkan halaman Hal. 50–55 menampilkan kartu ringkasan visual persamaan agar bebas dari tautan gambar rusak apabila berkas foto belum tersimpan di direktori aset lokal.

3. **Gamifikasi, Penyimpanan Defensif & Evaluasi Bab 1**:
   - Menambahkan 5 lencana baru (*Penjumlah Rapi*, *Ahli Menyimpan*, *Master Sifat Hitung*, *Pengurang Cermat*, *Ahli Meminjam* — total 15 lencana) dan 5 Tips Belajar Harian baru (total 17 tips).
   - Memperluas **Kuis Tantangan Bab 1** menjadi 12 soal adaptif yang mencakup tepat seluruh 12 pelajaran (`Pelajaran 01` hingga `Pelajaran 12`).
   - Memperkuat `loadProgressState()` di `src/domain/storage.ts` dengan penggabungan per-topik agar pengguna lama tetap memiliki inisialisasi topik baru secara aman tanpa perlu menghapus progres lama.

## Konsekuensi

- **Positif**: Siswa mendapat bimbingan langkah demi langkah lengkap untuk operasi hitung penjumlahan dan pengurangan beserta pengecekan kesalahan klasik (lupa menyimpan 1 puluhan atau lupa mengurangi puluhan saat meminjam).
- **Trade-off**: Foto halaman 50–55 belum tersedia di `/public/assets/aistudio/`, sehingga kartu visual pengganti ditampilkan pada panel buku agar antarmuka tetap konsisten dan bebas error 404; foto asli dapat ditambahkan ke `TEXTBOOK_PAGES.page50..page55` kapan saja tanpa mengubah struktur UI.
