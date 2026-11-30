# ADR-0001: Arsitektur Tutor Matematika Adaptif SD Kelas 3 (PintarHitung)

- **Status**: Accepted
- **Tanggal**: 2026-11-30
- **Konteks**: Pembuatan aplikasi tutor belajar anak berbahasa Indonesia untuk Matematika SD Kelas III (Bab 1: Bilangan Cacah Sampai dengan 1.000 berdasarkan 8 halaman buku teks terlampir), dengan kebutuhan interaktif untuk perangkat tablet, panduan langkah demi langkah, gamifikasi, kuis, papan peringkat, dan pemantauan orang tua.

## Keputusan Arsitektur

1. **Pemisahan Domain Logika Murni (`src/domain/`) dari UI (`src/components/`)**:
   - `numberWords.ts`: Mesin konversi bilangan cacah 0–1.000 ke nama bilangan baku bahasa Indonesia (`terbilang`), bentuk panjang (`bentukPanjang`), dan uraian nilai tempat (`uraiNilaiTempat`) yang menangani aturan khusus (`seratus`, `sebelas`, `12–19 belas`, angka `0` di puluhan/satuan, dan `1.000` / `seribu`).
   - `questionGenerator.ts`: Generator soal deterministik berdasarkan materi buku teks (Kubus Satuan, Tabel 1.1, Latihan 1.1, Peternakan Bebek Kakek Amir, Tabel 1.2, dan Smart MATIKA 3 bentuk penulisan), disertai 3 langkah panduan (`StepHint[]`) per soal.
   - `adaptiveEngine.ts`: Mesin adaptif murni dengan 3 tingkat kesulitan (`1: Dasar`, `2: Menengah`, `3: Tantangan`). Naik level otomatis setelah 3 jawaban benar berturut-turut tanpa panduan, dan turun level dengan lembut setelah 2 kesalahan berturut-turut agar anak tetap percaya diri.
   - `storage.ts`: Persistensi sisi klien menggunakan `localStorage` dengan skema tervalidasi dan data awal deterministik agar papan peringkat serta Portal Orang Tua langsung berfungsi tanpa hambatan login pada perangkat tablet anak.

2. **Desain Aksesibel untuk Tablet & Ramah Anak**:
   - Target sentuh minimal `44px–56px` pada semua tombol, papan angka cepat untuk latihan menulis bilangan, dan warna nilai tempat konsisten (`Biru = Ratusan`, `Hijau = Puluhan`, `Oranye = Satuan`) yang dipasangkan dengan teks eksplisit (tidak hanya mengandalkan warna).
   - Dukungan pengucapan suara bahasa Indonesia opsional melalui Web Speech API (`id-ID`) dengan degradasi aman jika browser tidak mendukung.

3. **Kerangka Pengujian Otomatis (`node:test` + `tsx`)**:
   - Seluruh aturan matematika, mesin adaptif, generator soal, hadiah XP/bintang, dan papan peringkat diuji secara deterministik lewat `npm test` (`tsx --test src/domain/*.test.ts`).

## Konsekuensi

- **Positif**: Performa sangat cepat tanpa ketergantungan API eksternal, konten matematika 100% akurat sesuai kurikulum SD Kelas III, mudah diperluas ke mata pelajaran lain (`SUBJECTS`) dengan menambah modul domain baru, serta mudah diuji otomatis.
- **Keterbatasan**: Data tersimpan secara lokal di browser perangkat (bukan sinkronisasi lintas perangkat awan); papan peringkat teman sekelas menggunakan data kelas simulasi yang dipadukan secara dinamis dengan skor langsung siswa.
