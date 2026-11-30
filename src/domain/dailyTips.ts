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
