# ADR-0008: Penanda Pembaruan Pelajaran, Sinkronisasi Hasil Kuis & Perbaikan Visual Aritmetika

- **Status**: Diterima
- **Tanggal**: 2026-11-30
- **Konteks**:
  1. Pengguna mengunggah ulang 6 foto halaman **Hal. 50–55** (`F. Pengurangan Bilangan Cacah Sampai dengan 100`) dan meminta memastikan kelengkapan implementasi serta menandai pelajaran yang diperbarui secara jelas pada antarmuka.
  2. Pemeriksaan langsung foto Hal. 53 menunjukkan bagian *Ayo, Berpikir Kritis* membahas perbandingan kemudahan 3 cara pengurangan (susun panjang, susun pendek, dan cara samping).
  3. Tinjauan kode menemukan 4 celah kualitas: (a) tampilan susun pendek `QuestionCard` menghilangkan kolom ratusan pada penjumlahan dua angka berjumlah ≥ 100 (`28 + 79 = 107`, `71 + 29 = 100`), (b) susun panjang pengurangan 3 angka meminjam (`362 − 147`) belum menampilkan uraian pinjaman `300 + 50 + 12`, (c) penyelesaian kuis belum menyinkronkan percobaan/akurasi per topik ke Portal Orang Tua, dan (d) penghitung soal harian tidak otomatis direset saat berganti tanggal.

## Keputusan Arsitektur

1. **Penanda Pembaruan & Rentang Halaman pada Pelajaran (`LessonDefinition`)**:
   - Menambahkan `pageRangeLabel` (mis. `Hal. 50–54`, `Hal. 55`) pada seluruh 12 pelajaran serta properti opsional `updateStatus: { label: 'Diperbarui' | 'Materi Baru', note: string }` pada `Pelajaran 08–12`.
   - Menampilkan label rentang halaman dan penanda **Diperbarui** secara bersih dan konsisten di `HomeDashboard`, header `LessonWorkspace`, serta kartu `QuizCenter`.
   - Menyelaraskan isi `TEXTBOOK_PAGES.page53` dengan kutipan langsung *Ayo, Berpikir Kritis* dari foto Hal. 53.

2. **Perbaikan Visual Aritmetika (`QuestionCard.tsx`)**:
   - Mengubah deteksi 3 digit pada `additionVisual` menjadi `a >= 100 || b >= 100 || a + b >= 100` dengan pengosongan sel ratusan untuk angka 2 digit agar `28 + 79` menampilkan hasil penuh `1 0 7` (dan `71 + 29` menampilkan `1 0 0`).
   - Memperbarui `subtractionVisual` mode `susun-panjang` 3 digit agar menampilkan uraian peminjaman `${ratusanValue} + ${puluhanValue - 10} + ${satuanValue + 10}` saat panduan dibuka atau soal terjawab benar.

3. **Sinkronisasi Kuis & Reset Target Harian (`adaptiveEngine.ts`, `storage.ts`, `App.tsx`, `QuizCenter.tsx`)**:
   - Menambahkan fungsi murni `applyQuizRecordsToTopics()` agar jawaban kuis (baik kuis per pelajaran maupun Kuis Tantangan Bab 1) ikut memperbarui akurasi, jumlah percobaan, dan penyesuaian adaptif per topik di Portal Orang Tua.
   - Menambahkan `lastActiveDate` (`YYYY-MM-DD` lokal via `getLocalDateKey()`) sehingga `todayQuestionsSolved` otomatis kembali ke `0` pada hari baru.

## Konsekuensi

- **Positif**: Siswa dan orang tua langsung mengetahui pelajaran mana yang baru diperbarui serta rentang halaman bukunya, tampilan susun pendek/panjang akurat pada seluruh rentang bilangan hingga 3 digit, dan statistik Portal Orang Tua selalu sinkron antara latihan dan kuis.
- **Catatan Aset**: Keenam foto Hal. 50–55 belum tersimpan sebagai berkas lokal di `/public/assets/aistudio/`, sehingga kartu ringkasan visual interaktif tetap digunakan agar halaman tidak pernah memuat gambar rusak (404).
