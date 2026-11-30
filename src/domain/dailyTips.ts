export interface DailyLearningTip {
  id: string;
  topicTag: string;
  title: string;
  body: string;
  example: string;
}

export const DAILY_LEARNING_TIPS: DailyLearningTip[] = [
  {
    id: 'tip-kubus-sepuluh',
    topicTag: 'Kubus Satuan',
    title: 'Aturan Ajaib Angka 10 pada Kubus',
    body: 'Setiap 10 kubus satuan bergabung menjadi 1 batang puluhan, dan 10 batang puluhan menjadi 1 papan ratusan. Kumpulkan 10 papan ratusan untuk membuat 1.000!',
    example: '10 ratusan = 1 ribuan = 1.000 (seribu)',
  },
  {
    id: 'tip-seratus',
    topicTag: 'Membaca Bilangan',
    title: 'Angka 1 di Ratusan Dibaca "Seratus"',
    body: 'Jika angka paling kiri adalah 1 pada bilangan tiga angka, bacalah "seratus", bukan "satu ratus".',
    example: '125 dibaca "seratus dua puluh lima"',
  },
  {
    id: 'tip-nol-tengah',
    topicTag: 'Menulis Bilangan',
    title: 'Jangan Lupa Angka 0 di Tempat Puluhan',
    body: 'Kalau nama bilangan tidak menyebut kata "puluh" atau "belas", berarti tempat puluhannya kosong dan harus diisi angka 0.',
    example: 'Tujuh ratus tujuh ditulis 707 (bukan 77)',
  },
  {
    id: 'tip-belasan',
    topicTag: 'Membaca Bilangan',
    title: 'Kenali Pasangan Sebelas & Belasan',
    body: 'Angka 11 di akhir bilangan dibaca "sebelas", sedangkan 12 sampai 19 selalu memakai kata "belas".',
    example: '411 = empat ratus sebelas · 513 = lima ratus tiga belas',
  },
  {
    id: 'tip-kiri-kanan',
    topicTag: 'Nilai Tempat',
    title: 'Selalu Baca dari Kiri ke Kanan',
    body: 'Mulailah dari nilai tempat terbesar di sebelah kiri: Ratusan dulu, lalu Puluhan di tengah, dan terakhir Satuan di kanan.',
    example: '249 -> dua ratus (2) · empat puluh (4) · sembilan (9)',
  },
  {
    id: 'tip-tiga-kotak',
    topicTag: 'Menulis Bilangan',
    title: 'Pakai Trik 3 Kotak Nilai Tempat',
    body: 'Saat mengubah kata menjadi angka, bayangkan 3 kotak berurutan: Ratusan, Puluhan, dan Satuan agar tidak ada angka yang terlewat.',
    example: 'Seratus tujuh puluh -> [1] [7] [0] = 170',
  },
  {
    id: 'tip-bentuk-panjang',
    topicTag: 'Smart MATIKA',
    title: 'Cara Cepat Menulis Bentuk Panjang',
    body: 'Tambahkan dua nol di belakang angka ratusan, satu nol di belakang angka puluhan, lalu tulis satuannya. Jika angkanya 0, tetap tulis 0.',
    example: '265 = 200 + 60 + 5 · 309 = 300 + 0 + 9',
  },
  {
    id: 'tip-posisi-angka',
    topicTag: 'Berpikir Kritis',
    title: 'Posisi Angka Mengubah Nilainya',
    body: 'Meskipun angkanya sama, menukar urutan angka membuat nilai ratusan dan puluhannya ikut berubah menjadi bilangan baru.',
    example: '738 (700 + 30 + 8) berbeda dengan 873 (800 + 70 + 3)',
  },
  {
    id: 'tip-tempat-vs-nilai',
    topicTag: 'Nilai Tempat',
    title: 'Bedakan Nilai Tempat dan Nilai Angka',
    body: 'Nilai tempat adalah nama posisinya (Ratusan, Puluhan, Satuan), sedangkan nilai angka adalah nilainya (200, 60, 5).',
    example: 'Pada 265, angka 6 di tempat Puluhan dan bernilai 60',
  },
  {
    id: 'tip-uang-seribu',
    topicTag: 'Nilai Tempat 1.000',
    title: 'Menghapus Satu Angka Nol Mengubah Nilai!',
    body: 'Bilangan 1.000 adalah bilangan empat angka (1 ribuan). Jika satu angka 0 dihapus, nilainya langsung berubah menjadi 100 (1 ratusan).',
    example: '1.000 (seribu) tanpa satu angka 0 -> 100 (seratus)',
  },
  {
    id: 'tip-mulut-buaya',
    topicTag: 'Membandingkan',
    title: 'Trik Mulut Terbuka untuk Tanda < dan >',
    body: 'Bayangkan tanda > dan < seperti mulut buaya lapar yang selalu terbuka ke arah bilangan yang lebih besar. Bandingkan ratusannya dulu, baru puluhan dan satuan!',
    example: '175 > 112 (puluhan 7 lebih besar dari 1) · 245 < 249',
  },
  {
    id: 'tip-mengurutkan',
    topicTag: 'Mengurutkan',
    title: 'Cek Kata "Paling Sedikit" atau "Paling Banyak"',
    body: 'Sebelum mengurutkan bilangan, baca pertanyaannya baik-baik apakah diminta dari yang paling kecil (naik) atau paling besar (turun).',
    example: '125, 105, 113 paling sedikit -> 105, 113, 125',
  },
  {
    id: 'tip-susun-pendek',
    topicTag: 'Penjumlahan Bersusun',
    title: 'Selalu Jumlahkan dari Kanan (Satuan) Dulu',
    body: 'Saat menghitung penjumlahan bersusun pendek, sejajarkan satuan dengan satuan dan puluhan dengan puluhan, lalu mulai menjumlahkan dari kolom satuan di kanan.',
    example: '24 + 13 -> satuan 4+3=7, puluhan 2+1=3 -> 37',
  },
  {
    id: 'tip-menyimpan-sepuluh',
    topicTag: 'Penjumlahan Menyimpan',
    title: 'Jika Satuan 10 atau Lebih, Simpan 1 Puluhan!',
    body: 'Ketika jumlah angka satuan mencapai 10 atau lebih (misalnya 4 + 8 = 12), tulis satuannya (2) di bawah satuan dan simpan 1 puluhan di atas kolom puluhan.',
    example: '34 + 18 -> 4+8=12 (tulis 2, simpan 1) -> 1+3+1=5 -> 52',
  },
  {
    id: 'tip-sifat-penjumlahan',
    topicTag: 'Sifat Penjumlahan',
    title: 'Tukar atau Kelompokkan Agar Lebih Mudah',
    body: 'Pada penjumlahan, urutan bilangan boleh ditukar (komutatif) atau dikelompokkan berbeda (asosiatif) untuk mencari pasangan yang berjumlah puluhan bulat seperti 10 atau 50.',
    example: '15 + 30 + 25 = (15 + 25) + 30 = 40 + 30 = 70',
  },
  {
    id: 'tip-kurang-tanpa-pinjam',
    topicTag: 'Pengurangan Bersusun',
    title: 'Kurangi dari Kanan (Satuan) Dulu',
    body: 'Sama seperti penjumlahan, pada pengurangan bersusun selalu kurangi angka satuan di kanan terlebih dahulu, baru kurangi angka puluhan di sebelah kiri.',
    example: '48 - 15 -> satuan 8 - 5 = 3, puluhan 4 - 1 = 3 -> 33',
  },
  {
    id: 'tip-kurang-meminjam',
    topicTag: 'Pengurangan Meminjam',
    title: 'Pinjam 1 Puluhan Saat Satuan Kurang!',
    body: 'Jika satuan di atas lebih kecil daripada di bawah (misalnya 6 - 8), pinjam 1 puluhan (= 10 satuan) sehingga satuannya bertambah 10 dan puluhannya berkurang 1.',
    example: '56 - 38 -> pinjam 1 puluhan jadi 4 puluhan + 16 satuan -> 16 - 8 = 8, 4 - 3 = 1 -> 18',
  },
  {
    id: 'tip-kalimat-hilang',
    topicTag: 'Kalimat Matematika',
    title: 'Cari Bilangan Hilang dengan Operasi Kebalikan',
    body: 'Jika kamu melihat kalimat penjumlahan dengan angka kosong seperti 28 + ... = 39, cukup kurangkan hasilnya dengan bilangan yang sudah diketahui!',
    example: '28 + ... = 39 -> hitung 39 − 28 = 11 -> jadi 28 + 11 = 39',
  },
  {
    id: 'tip-pola-berulang',
    topicTag: 'Pola Warna & Bentuk',
    title: 'Temukan Kelompok Pola yang Berulang',
    body: 'Pada pola warna atau bentuk, perhatikan urutan awal yang terus diulang-ulang (misalnya biru–merah–kuning) untuk menebak gambar selanjutnya.',
    example: 'Biru, Merah, Kuning, Biru, Merah, Kuning -> selanjutnya Biru',
  },
  {
    id: 'tip-pola-ukuran',
    topicTag: 'Pola Ukuran',
    title: 'Bedakan Pola Membesar dan Pola Mengecil',
    body: 'Pola membesar dimulai dari ukuran paling kecil lalu semakin besar, sedangkan pola mengecil dimulai dari paling besar lalu semakin kecil secara teratur.',
    example: 'Kecil -> Sedang -> Besar (Membesar) · Besar -> Sedang -> Kecil (Mengecil)',
  },
  {
    id: 'tip-pola-jumlah',
    topicTag: 'Pola Bertambah & Berkurang',
    title: 'Hitung Selisih Tetap di Setiap Langkah Pola',
    body: 'Untuk melengkapi pola jumlah gambar, cari dulu selisih antar kotak (bertambah +3 atau berkurang −2), lalu terapkan aturan yang sama ke kotak kosong!',
    example: 'Topi: 2, 5, 8, 11 (+3 setiap langkah) -> berikutnya 11 + 3 = 14',
  },
  {
    id: 'tip-pola-bilangan-selisih',
    topicTag: 'Pola Bilangan',
    title: 'Cari Beda Tetap untuk Menebak Angka Berikutnya',
    body: 'Pada pola bilangan membesar, tambahkan selisih tetap ke angka terakhir. Pada pola bilangan mengecil, kurangkan selisih tetapnya!',
    example: '1, 5, 9, 13 (+4) -> 17 · 54, 48, 42, 36 (−6) -> 30',
  },
  {
    id: 'tip-genap-ganjil',
    topicTag: 'Smart MATIKA · Genap & Ganjil',
    title: 'Kenali Pola Bilangan Genap dan Ganjil',
    body: 'Bilangan genap adalah kelipatan 2 (habis dibagi 2) seperti 2, 4, 6, 8. Bilangan ganjil tidak habis dibagi 2 seperti 1, 3, 5, 7.',
    example: 'Genap: 2, 4, 6, 8, 10 (+2) · Ganjil: 1, 3, 5, 7, 9 (+2)',
  },
  {
    id: 'tip-tambah-ratusan-simpan2',
    topicTag: 'Penjumlahan Ratusan',
    title: 'Penjumlahan 3 Angka Bisa Menyimpan Dua Kali!',
    body: 'Hitung dari kanan: jika satuan >= 10 simpan 1 ke puluhan, dan jika puluhan juga >= 10 simpan 1 lagi ke kolom ratusan!',
    example: '294 + 327 -> satuan 4+7=11 (simpan 1), puluhan 1+9+2=12 (simpan 1), ratusan 1+2+3=6 -> 621',
  },
  {
    id: 'tip-kurang-ratusan-pinjam2',
    topicTag: 'Pengurangan Ratusan',
    title: 'Urai Bilangan Saat Meminjam Dua Kali',
    body: 'Saat satuan dan puluhan atas sama-sama kurang (misal 512 − 387), urai 512 menjadi 400 + 100 + 12 agar setiap kolom mudah dikurangi!',
    example: '512 − 387 = (400−300) + (100−80) + (12−7) = 100 + 20 + 5 = 125',
  },
  {
    id: 'tip-nilai-hilang-kurang',
    topicTag: 'Nilai Hilang Bab 3',
    title: 'Perhatikan Posisi Kotak Kosong pada Pengurangan!',
    body: 'Jika kotak kosong di depan (□ − 187 = 112), cari dengan menjumlahkan: 112 + 187 = 299. Jika di tengah (125 − ___ = 100), kurangkan: 125 − 100 = 25!',
    example: '□ − 187 = 112 -> 299 · 125 − ___ = 100 -> 25',
  },
];

const VISIT_COUNTER_KEY = 'pintarhitung_sd3_tip_visit_v1';

/**
 * Mengambil tips belajar harian secara murni berdasarkan tanggal dan urutan kunjungan.
 */
export function getDailyLearningTip(date: Date = new Date(), visitOffset = 0): DailyLearningTip {
  const daySeed =
    date.getFullYear() * 372 + (date.getMonth() + 1) * 31 + date.getDate();
  const safeIndex = Math.abs(daySeed + visitOffset) % DAILY_LEARNING_TIPS.length;
  return DAILY_LEARNING_TIPS[safeIndex];
}

export function getNextTipIndex(currentIndex: number, total = DAILY_LEARNING_TIPS.length): number {
  if (total <= 0) return 0;
  return (currentIndex + 1) % total;
}

/**
 * Mengambil indeks tips baru setiap kali aplikasi dibuka dengan menaikkan penghitung kunjungan lokal.
 */
export function resolveSessionTipIndex(date: Date = new Date()): number {
  let visitCount = 0;
  if (typeof window !== 'undefined') {
    try {
      const prev = Number.parseInt(window.localStorage.getItem(VISIT_COUNTER_KEY) ?? '0', 10);
      visitCount = Number.isNaN(prev) ? 0 : prev;
      window.localStorage.setItem(VISIT_COUNTER_KEY, String(visitCount + 1));
    } catch {
      visitCount = 0;
    }
  }
  const daySeed =
    date.getFullYear() * 372 + (date.getMonth() + 1) * 31 + date.getDate();
  return Math.abs(daySeed + visitCount) % DAILY_LEARNING_TIPS.length;
}
