# ADR-0003: Profil Default Nayra & Efek Perayaan Confetti Berbasis Pustaka Animasi

- **Status**: Accepted
- **Tanggal**: 2026-11-30
- **Konteks**: Memperbarui nama default siswa menjadi **Nayra** serta meningkatkan umpan balik gamifikasi dengan efek perayaan visual (confetti + banner animasi) setiap kali siswa membuka lencana baru atau meraih skor kuis sempurna 100%.

## Keputusan Arsitektur

1. **Profil Default & Migrasi Aman (`adaptiveEngine.ts` & `storage.ts`)**:
   - Mengubah nilai awal `profile.name` menjadi `'Nayra'`.
   - Menambahkan migrasi ringan di `loadProgressState` agar sesi lokal lama yang masih memakai nama bawaan sebelumnya otomatis diperbarui menjadi `'Nayra'` tanpa menghapus progres belajar yang sudah tersimpan.

2. **Deteksi Perayaan Murni (`src/domain/celebration.ts`)**:
   - Memisahkan logika deteksi perayaan (`detectCelebrationEvent`) dari komponen UI agar dapat diuji unit secara deterministik untuk 4 kondisi: tidak ada perayaan, lencana baru (`new-badge`), skor kuis 100% (`perfect-quiz`), serta kombinasi keduanya (`perfect-and-badge`).

3. **Pustaka Animasi `canvas-confetti` + `motion/react` (`src/utils/confetti.ts`, `src/components/CelebrationOverlay.tsx`)**:
   - Menggunakan pustaka `canvas-confetti` dengan palet warna cerah selaras aplikasi dan opsi `disableForReducedMotion: true` demi aksesibilitas.
   - Memadukan semburan confetti dengan spanduk animasi `CelebrationOverlay` berbasis `motion/react` (`AnimatePresence`) yang otomatis tertutup dalam 6,5 detik atau bisa ditutup manual oleh siswa.

## Konsekuensi

- **Positif**: Memberikan apresiasi instan yang menyenangkan di tablet maupun desktop saat siswa mencapai tonggak penting, tetap ringan, teruji otomatis, dan patuh pada `prefers-reduced-motion`.
