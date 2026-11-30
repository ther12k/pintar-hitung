# ADR-0010: Penambahan Bab 2 Subbab B (Pola Bilangan), Bab 3 (Operasi Hitung Ratusan), Deduplikasi Foto & Pengelompokan Bab

- **Status**: Diterima
- **Tanggal**: 2026-11-30
- **Versi Terkait**: `0.9.0`

## Konteks
Pengguna mengunggah 20 foto halaman buku Matematika SD/MI Kelas III yang ditujukan untuk rentang **Hal. 84–89** (lanjutan Bab 2: Pola Bilangan) dan **Hal. 101–109** (Bab 3: Operasi Hitung pada Bilangan Cacah < 1.000), sekaligus meminta:
1. Audit kelengkapan halaman (melaporkan jika ada halaman yang hilang dan mengabaikan foto duplikat).
2. Menambahkan pelajaran baru yang autentik sesuai foto buku.
3. Mengelompokkan dan menata tampilan seluruh pelajaran berdasarkan **Bab (Bab 1, Bab 2, Bab 3)** agar navigasi tidak menumpuk dalam satu daftar datar yang panjang.

Hasil audit visual seluruh 20 foto:
- **Hal. 89 hilang (tidak ditemukan)** di unggahan.
- **Hal. 101–109 lengkap** (9 halaman berurutan), dengan **Hal. 101** miring 90° searah jarum jam sehingga memerlukan rotasi `-90°`.
- **6 foto duplikat diabaikan**: 1 duplikat Hal. 83 (`8.36.01 PM`) serta 5 foto duplikat/miring untuk Hal. 84–88 yang digantikan oleh versi tegak beresolusi lebih jelas.

## Keputusan
1. **Memperluas Kurikulum ke 3 Bab, 61 Halaman Terpandu & 21 Pelajaran (`src/domain/curriculum.ts`, `types.ts`)**:
   - Memperluas `ChapterId` menjadi `'bab-1' | 'bab-2' | 'bab-3'`.
   - Menambahkan **14 halaman buku unik** (`Hal. 84–88` pada `bab-2` dan `Hal. 101–109` pada `bab-3`, dengan `imageRotation: -90` pada `Hal. 101`), sehingga total menjadi **61 halaman terurut**.
   - Menambahkan **5 pelajaran baru (Pelajaran 17–21)**:
     - Pelajaran 17 (`pola-bilangan-membesar-mengecil`, Bab 2 Hal. 84–87): Pola bilangan membesar & mengecil (+4, +3, +5, −6, panen stroberi Amir +6).
     - Pelajaran 18 (`pola-bilangan-genap-ganjil`, Bab 2 Hal. 88): Pola bilangan asli, genap, ganjil (*Smart MATIKA*) & permainan kartu pola (*Ruang Bermain*).
     - Pelajaran 19 (`penjumlahan-ratusan`, Bab 3 Hal. 101–105): Penjumlahan ratusan hasil < 1.000 tanpa menyimpan, menyimpan 1 kali, menyimpan 2 kali (`294 + 327 = 621`), dan sifat komutatif.
     - Pelajaran 20 (`pengurangan-ratusan`, Bab 3 Hal. 105–107): Pengurangan ratusan tanpa meminjam (`750 − 240`, `336 − 215`), meminjam 1 kali, hingga meminjam 2 kali (`512 − 387 = 125` dengan uraian `400 + 100 + 12`).
     - Pelajaran 21 (`nilai-hilang-ratusan`, Bab 3 Hal. 107–109): Menentukan nilai belum diketahui (`□`, `___`, `...`) hingga ratusan beserta analisis *Ayo, Berpikir Kritis* perbedaan sifat penjumlahan & pengurangan.
   - Menambahkan 5 lencana baru (total 24) dan 5 Tips Belajar Harian baru (total 26).
2. **Visualisasi Pola Bilangan & Aritmetika 3 Angka Menyimpan/Meminjam 2 Kali**:
   - Menambahkan varian `number-sequence` pada `PatternVisual.tsx` dan 4 preset `PatternExplorer` untuk Pelajaran 17–18.
   - Meningkatkan `QuestionCard.tsx` agar `additionVisual` menghitung simpanan puluhan (`carryToTens`) dan ratusan (`carryToHundreds`) secara dinamis, serta `subtractionVisual` menghitung peminjaman tunggal maupun ganda (`borrowFromTens` & `borrowFromHundreds`) sehingga `512 − 387` tampil akurat sebagai `400 + 100 + 12` (susun panjang) dan `4 | 10 | 12` (susun pendek).
3. **Pengelompokan Tampilan Per Bab di Seluruh Halaman Utama**:
   - `HomeDashboard`, `QuizCenter`, `ParentDashboard`, dan `TextbookPageGuide` kini menampilkan struktur kelompok **Bab 1 / Bab 2 / Bab 3** yang tegas dengan pita tajuk bab (rentang halaman, rata-rata penguasaan, dan tombol Kuis Tantangan Bab) serta tab filter per bab.
   - `generateChapterQuiz` mendukung `bab-1` (13 soal), `bab-2` (10 soal — 2 per pelajaran), dan `bab-3` (6 soal — 2 per pelajaran).

## Konsekuensi
- **Positif**: Siswa dan orang tua langsung melihat struktur 3 Bab secara rapi tanpa kebingungan mencari pelajaran di daftar panjang, serta visualisasi menyimpan/meminjam 2 kali pada bilangan ratusan tampil 100% akurat sesuai buku teks.
- **Catatan**: Ketika foto **Hal. 89** tersedia di sesi berikutnya, halaman tersebut dapat langsung disisipkan pada `bab-2` tanpa mengubah struktur `bab-3`.
