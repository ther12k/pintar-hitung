# ADR-0004: Memulai Progres dari Bab 1 Pelajaran 1 & Fitur Tips Belajar Harian

- **Status**: Diterima
- **Tanggal**: 2026-11-30
- **Konteks**:
  Pengguna meminta agar pengalaman belajar anak (**Nayra**) dimulai benar-benar dari awal (**Bab 1 · Pelajaran 01** tanpa riwayat latihan simulasi bawaan) dan menambahkan fitur **Tips Belajar Harian** pada halaman `HomeDashboard` yang menyajikan saran matematika singkat setiap kali aplikasi dibuka.

## Keputusan Arsitektur

1. **Keadaan Awal Bersih untuk Bab 1 Pelajaran 1 (`adaptiveEngine.ts` & `storage.ts`)**:
   - `createInitialProgressState()` disetel ke kondisi awal murni: `xp: 0`, `weeklyXp: 0`, `stars: 0`, `currentStreak: 0`, `bestStreak: 0`, `todayQuestionsSolved: 0`, `unlockedBadgeIds: []`, `activityLog: []`, serta keempat topik Bab 1 dimulai dari `difficulty: 1` (*Dasar*), `attempts: 0`, dan `lessonsCompleted: 0`.
   - Kunci penyimpanan lokal dinaikkan dari `pintarhitung_sd3_progress_v1` ke `pintarhitung_sd3_progress_v2` agar perangkat yang sebelumnya menyimpan data simulasi lama langsung memulai perjalanan baru dari Bab 1 Pelajaran 01 secara bersih.
   - Tombol aksi utama di `HomeDashboard` menampilkan **"Mulai Bab 1 · Pelajaran 01"** saat belum ada percobaan, dan `ParentDashboard` menampilkan pesan pendampingan awal yang ramah ketika `totalAttempts === 0`.

2. **Modul Murni Tips Belajar Harian (`src/domain/dailyTips.ts`)**:
   - Menyediakan 8 saran matematika SD Kelas 3 berbasis materi Bab 1 (aturan 10 kubus, pembacaan *seratus*, angka 0 di puluhan, belasan, baca kiri-ke-kanan, trik 3 kotak nilai tempat, bentuk panjang Smart MATIKA, dan nilai posisi angka).
   - Memisahkan fungsi deterministik `getDailyLearningTip(date, visitOffset)` dan `getNextTipIndex(currentIndex, total)` agar mudah diuji unit secara terisolasi.
   - `resolveSessionTipIndex()` menyimpan penghitung kunjungan ringan di `localStorage` (`pintarhitung_sd3_tip_visit_v1`) sehingga setiap kali anak membuka aplikasi, saran matematika yang muncul otomatis berganti dan segar.

3. **Komponen Kartu Tips di `HomeDashboard`**:
   - Ditempatkan tepat di bawah kartu Hero sebagai bagian terstruktur `<section aria-label="Tips Belajar Harian">` dengan warna hangat (*amber*), contoh numerik ber-`tabular-nums`, tombol **Dengarkan** (`id-ID` Web Speech API), serta tombol **Tips Lainnya** berdimensi sentuh tablet (`min-h-[44px]`).

## Konsekuensi

- **Positif**: Siswa mengalami perjalanan belajar autentik sejak soal pertama Bab 1 Pelajaran 01; setiap kunjungan menghadirkan tips matematika baru yang memperkuat konsep nilai tempat; seluruh logika inti teruji otomatis melalui `dailyTips.test.ts` dan `adaptiveEngine.test.ts`.
- **Trade-off**: Kenaikan versi kunci `localStorage` ke `v2` memulai ulang progres lama di browser lokal, yang memang selaras dengan permintaan memulai dari awal Bab 1 Pelajaran 1.
