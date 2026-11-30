import {
  bentukPanjang,
  formatLambangBilangan,
  normalizeJawabanKata,
  parseAngkaInput,
  terbilang,
  terbilangKapital,
  uraiNilaiTempat,
} from './numberWords';
import type { ChapterId, DifficultyLevel, LessonId, MathQuestion, PatternSequenceItem, StepHint } from './types';

interface NumberPoolByDifficulty {
  1: number[];
  2: number[];
  3: number[];
}

// Kumpulan angka yang diambil langsung dari buku (Hal. 4 - Hal. 23)
const POOLS: Record<LessonId, NumberPoolByDifficulty> = {
  'kubus-nilai-tempat': {
    1: [125, 178, 234, 240, 249, 323, 358, 421],
    2: [170, 250, 340, 470, 522, 647, 667, 738],
    3: [109, 309, 507, 609, 707, 804, 1000],
  },
  'membaca-bilangan': {
    1: [125, 151, 233, 279, 344, 378, 489, 555],
    2: [114, 372, 411, 470, 513, 621, 780, 900],
    3: [109, 309, 507, 707, 801, 804, 989, 995, 1000],
  },
  'menulis-bilangan': {
    1: [112, 194, 200, 273, 286, 325, 382, 400, 441],
    2: [170, 250, 314, 500, 513, 600, 745, 825, 891],
    3: [109, 309, 507, 700, 707, 801, 900, 939, 999, 1000],
  },
  'bentuk-panjang': {
    1: [265, 325, 421, 548, 647, 675, 738, 967],
    2: [170, 250, 470, 690, 780, 825, 939],
    3: [109, 309, 507, 609, 707, 803, 804, 873],
  },
  'nilai-tempat-angka': {
    1: [265, 378, 437, 483, 613, 876, 935],
    2: [120, 136, 140, 162, 240, 647],
    3: [105, 701, 909, 309, 707, 1000],
  },
  'membandingkan-bilangan': {
    1: [175, 297, 683, 763, 876, 442],
    2: [244, 245, 243, 247, 249, 672],
    3: [105, 309, 507, 707, 801, 909],
  },
  'mengurutkan-bilangan': {
    1: [125, 249, 358, 470, 647, 876],
    2: [105, 113, 120, 136, 140, 162],
    3: [109, 309, 507, 701, 707, 909],
  },
  'penjumlahan-tanpa-menyimpan': {
    1: [37, 52, 49, 48, 46],
    2: [79, 89, 77, 76, 66],
    3: [359, 458, 676, 678],
  },
  'penjumlahan-menyimpan': {
    1: [52, 61, 44, 51],
    2: [94, 91, 82, 95, 92, 63, 83, 71],
    3: [107, 100, 383, 395],
  },
  'sifat-penjumlahan': {
    1: [9, 12, 15, 40, 78, 79],
    2: [70, 56, 80, 69, 81, 39],
    3: [8, 28, 70, 80, 100],
  },
  'pengurangan-tanpa-meminjam': {
    1: [33, 12, 17, 32, 31],
    2: [30, 18, 41, 43, 21, 22],
    3: [244, 344, 355, 533],
  },
  'pengurangan-meminjam': {
    1: [18, 25, 27, 35],
    2: [36, 43, 39, 28, 46],
    3: [44, 15, 125, 215],
  },
  'kalimat-matematika-hilang': {
    1: [11, 14, 16, 13, 12],
    2: [23, 18, 25, 19, 27],
    3: [39, 34, 48, 29, 45],
  },
  'pola-warna-bentuk': {
    1: [751, 752, 761, 821, 822],
    2: [753, 762, 823, 824],
    3: [754, 763, 825, 826],
  },
  'pola-membesar-mengecil': {
    1: [771, 772, 781, 791],
    2: [773, 782, 792, 793],
    3: [774, 783, 794, 795],
  },
  'pola-bertambah-berkurang': {
    1: [4, 5, 6, 9, 14, 3],
    2: [13, 7, 10, 1, 12],
    3: [9, 10, 16, 19, 8],
  },
  'pola-bilangan-membesar-mengecil': {
    1: [17, 15, 22, 30, 20],
    2: [28, 34, 21, 35, 42],
    3: [46, 28, 62, 50],
  },
  'pola-bilangan-genap-ganjil': {
    1: [10, 9, 8, 20, 5],
    2: [20, 19, 15, 22, 21],
    3: [18, 25, 14, 13],
  },
  'penjumlahan-ratusan': {
    1: [779, 767, 768, 778, 766],
    2: [384, 575, 436, 718, 774],
    3: [621, 643, 845, 744, 832],
  },
  'pengurangan-ratusan': {
    1: [510, 121, 332, 453, 353],
    2: [325, 425, 265, 353, 435],
    3: [125, 345, 245, 356, 357],
  },
  'nilai-hilang-ratusan': {
    1: [31, 32, 25, 100, 53],
    2: [299, 75, 225, 335, 245],
    3: [347, 623, 335, 348, 299],
  },
};

function seededPick<T>(items: T[], seed: number): T {
  const idx = Math.abs(seed) % items.length;
  return items[idx];
}

function deterministicShuffle<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let s = Math.abs(seed) + 1;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buildStepHints(targetNumber: number, mode: 'read' | 'write' | 'expanded' | 'cube'): StepHint[] {
  const info = uraiNilaiTempat(targetNumber);

  if (targetNumber === 1000) {
    return [
      {
        stepNumber: 1,
        title: 'Hitung jumlah papan ratusan',
        explanation: 'Ada 10 papan ratusan (10 × 100 satuan). 10 ratusan sama dengan 1 ribuan.',
        focusPlace: 'ribuan',
      },
      {
        stepNumber: 2,
        title: 'Perhatikan jumlah angka',
        explanation: 'Bilangan seribu terdiri atas empat angka: angka 1 di depan diikuti tiga angka 0 (1.000).',
        focusPlace: 'all',
      },
      {
        stepNumber: 3,
        title: 'Tulis atau baca hasilnya',
        explanation: 'Lambang bilangannya adalah 1.000 dan nama bilangannya dibaca "seribu".',
        focusPlace: 'all',
      },
    ];
  }

  if (mode === 'cube') {
    return [
      {
        stepNumber: 1,
        title: 'Hitung papan Ratusan (biru)',
        explanation: `Ada ${info.ratusan} papan ratusan, nilainya ${info.ratusanValue}.`,
        focusPlace: 'ratusan',
      },
      {
        stepNumber: 2,
        title: 'Hitung batang Puluhan (hijau)',
        explanation:
          info.puluhan === 0
            ? 'Tidak ada batang puluhan (0 puluhan), jadi angka tengahnya 0.'
            : `Ada ${info.puluhan} batang puluhan, nilainya ${info.puluhanValue}.`,
        focusPlace: 'puluhan',
      },
      {
        stepNumber: 3,
        title: 'Hitung kubus Satuan (oranye) & gabungkan',
        explanation: `Ada ${info.satuan} kubus satuan. Gabungkan: ${info.ratusanValue} + ${info.puluhanValue} + ${info.satuanValue} = ${info.formattedNumber}.`,
        focusPlace: 'satuan',
      },
    ];
  }

  if (mode === 'read') {
    const puluhanNote =
      info.puluhan === 0
        ? 'Angka puluhannya 0, jadi langsung lewati ke satuan.'
        : info.puluhan === 1
          ? `Puluhan 1 dan satuan ${info.satuan} digabung menjadi "${terbilang(info.puluhanValue + info.satuan)}".`
          : `Angka puluhannya ${info.puluhan}, dibaca "${terbilang(info.puluhanValue)}".`;

    return [
      {
        stepNumber: 1,
        title: 'Baca angka Ratusan (paling kiri)',
        explanation: `Angka ratusannya ${info.ratusan}, dibaca "${terbilang(info.ratusanValue)}".`,
        focusPlace: 'ratusan',
      },
      {
        stepNumber: 2,
        title: 'Cek angka Puluhan (tengah)',
        explanation: puluhanNote,
        focusPlace: 'puluhan',
      },
      {
        stepNumber: 3,
        title: 'Lengkapi dengan Satuan (paling kanan)',
        explanation:
          info.satuan === 0
            ? `Angka satuannya 0 (tidak disebut). Jadi ${info.formattedNumber} dibaca "${info.wordForm}".`
            : `Gabungkan semuanya: "${info.wordForm}".`,
        focusPlace: 'satuan',
      },
    ];
  }

  if (mode === 'write') {
    return [
      {
        stepNumber: 1,
        title: 'Tentukan angka Ratusan terlebih dahulu',
        explanation: `Dari "${terbilangKapital(targetNumber)}", ratusannya adalah ${info.ratusan} (${info.ratusanValue}).`,
        focusPlace: 'ratusan',
      },
      {
        stepNumber: 2,
        title: 'Tentukan angka Puluhan di tengah',
        explanation:
          info.puluhan === 0
            ? 'Tidak ada kata "puluh" atau "belas", berarti angka puluhannya adalah 0!'
            : `Bagian puluhannya menunjukkan angka ${info.puluhan}.`,
        focusPlace: 'puluhan',
      },
      {
        stepNumber: 3,
        title: 'Tentukan angka Satuan di belakang',
        explanation:
          info.satuan === 0
            ? `Tidak ada angka satuan, jadi tulis 0. Susunannya: ${info.ratusan} - ${info.puluhan} - ${info.satuan} -> ${info.formattedNumber}.`
            : `Satuannya adalah ${info.satuan}. Susun angkanya dari kiri ke kanan: ${info.formattedNumber}.`,
        focusPlace: 'satuan',
      },
    ];
  }

  // expanded mode
  return [
    {
      stepNumber: 1,
      title: 'Urai nilai Ratusan',
      explanation: `Angka ${info.ratusan} di tempat ratusan bernilai ${info.ratusanValue}.`,
      focusPlace: 'ratusan',
    },
    {
      stepNumber: 2,
      title: 'Urai nilai Puluhan',
      explanation:
        info.puluhan === 0
          ? 'Angka 0 di tempat puluhan tetap ditulis 0.'
          : `Angka ${info.puluhan} di tempat puluhan bernilai ${info.puluhanValue}.`,
      focusPlace: 'puluhan',
    },
    {
      stepNumber: 3,
      title: 'Tambahkan nilai Satuan',
      explanation: `Angka ${info.satuan} di tempat satuan bernilai ${info.satuanValue}. Jadi bentuk panjangnya: ${info.expandedForm}.`,
      focusPlace: 'satuan',
    },
  ];
}

function generateReadDistractors(target: number, seed: number): string[] {
  const correct = terbilangKapital(target);
  const info = uraiNilaiTempat(target);
  const candidates = new Set<string>([correct]);

  if (target === 1000) {
    candidates.add('Seratus');
    candidates.add('Sepuluh ribu');
    candidates.add('Seratus sepuluh');
  } else {
    // Jebakan umum anak SD: menukar puluhan & satuan, salah baca angka 0, salah baca belasan
    if (info.puluhan !== info.satuan) {
      const swapped = info.ratusan * 100 + info.satuan * 10 + info.puluhan;
      candidates.add(terbilangKapital(swapped));
    }
    if (info.ratusan < 9) {
      candidates.add(terbilangKapital(target + 100));
    } else {
      candidates.add(terbilangKapital(target - 100));
    }
    if (info.puluhan === 0 && info.satuan > 0) {
      // Jebakan klasik: 801 dibaca "Delapan ratus sepuluh" atau "Delapan puluh satu"
      candidates.add(terbilangKapital(info.ratusan * 100 + info.satuan * 10));
      candidates.add(terbilangKapital(info.ratusan * 10 + info.satuan));
    }
    if (info.puluhan === 1 && info.satuan > 0) {
      // Jebakan belasan: 513 vs 531
      candidates.add(terbilangKapital(info.ratusan * 100 + info.satuan * 10 + 1));
    }
    const fallbackOffsets = [10, -10, 1, -1, 11, 20];
    for (const offset of fallbackOffsets) {
      if (candidates.size >= 4) break;
      const alt = target + offset;
      if (alt >= 100 && alt <= 1000 && alt !== target) {
        candidates.add(terbilangKapital(alt));
      }
    }
  }

  return deterministicShuffle(Array.from(candidates).slice(0, 4), seed);
}

function generateExpandedDistractors(target: number, seed: number): string[] {
  const info = uraiNilaiTempat(target);
  const correct = info.expandedForm;
  const candidates = new Set<string>([correct]);

  // Jebakan 1: lupa nol pada puluhan atau ratusan
  candidates.add(`${info.ratusan} + ${info.puluhan} + ${info.satuan}`);
  // Jebakan 2: menukar puluhan dan satuan
  candidates.add(`${info.ratusanValue} + ${info.satuan * 10} + ${info.puluhan}`);
  // Jebakan 3: menukar ratusan dan puluhan
  if (info.puluhan > 0 && info.puluhan !== info.ratusan) {
    candidates.add(`${info.puluhan * 100} + ${info.ratusan * 10} + ${info.satuan}`);
  } else {
    candidates.add(`${info.ratusanValue} + ${info.puluhanValue + 10} + ${info.satuan}`);
  }
  candidates.add(`${info.ratusanValue} + ${info.puluhan} + ${info.satuan * 10}`);

  return deterministicShuffle(Array.from(candidates).slice(0, 4), seed);
}

function generateNumberChoiceDistractors(target: number, seed: number): string[] {
  const info = uraiNilaiTempat(target);
  const correct = formatLambangBilangan(target);
  const candidates = new Set<string>([correct]);

  if (target === 1000) {
    candidates.add('100');
    candidates.add('1.010');
    candidates.add('10.000');
  } else {
    if (info.puluhan === 0) {
      // Jebakan: 707 vs 77 vs 770
      candidates.add(formatLambangBilangan(info.ratusan * 10 + info.satuan));
      candidates.add(formatLambangBilangan(info.ratusan * 100 + info.satuan * 10));
    }
    if (info.puluhan !== info.satuan) {
      candidates.add(formatLambangBilangan(info.ratusan * 100 + info.satuan * 10 + info.puluhan));
    }
    const offsets = [10, 100, -10, 1, -1];
    for (const offset of offsets) {
      if (candidates.size >= 4) break;
      const alt = target + offset;
      if (alt >= 10 && alt <= 1000) {
        candidates.add(formatLambangBilangan(alt));
      }
    }
  }

  return deterministicShuffle(Array.from(candidates).slice(0, 4), seed);
}

export function generateQuestionForLesson(
  lessonId: LessonId,
  difficulty: DifficultyLevel,
  seed: number,
  excludeNumbers: number[] = [],
): MathQuestion {
  const pool = POOLS[lessonId][difficulty];
  const filteredPool = pool.filter((n) => !excludeNumbers.includes(n));
  const activePool = filteredPool.length > 0 ? filteredPool : pool;
  const target = seededPick(activePool, seed);
  const info = uraiNilaiTempat(target);

  if (lessonId === 'pola-bilangan-membesar-mengecil') {
    const seqByDiff: Record<
      DifficultyLevel,
      Array<{
        answer: number;
        prompt: string;
        context: string;
        caption: string;
        steps: Array<{ value: number | null; label?: string }>;
        step1: string;
        step2: string;
        step3: string;
        success: string;
        allowInput?: boolean;
      }>
    > = {
      1: [
        {
          answer: 17,
          prompt: 'Tentukan bilangan selanjutnya dari pola bilangan: 1, 5, 9, 13, ...',
          context: 'Gambar 2.2 & Tabel 2.0 Tugas Anto (Hal. 84)',
          caption: 'Pola Membesar: 1, 5, 9, 13, ?',
          steps: [
            { value: 1, label: 'Ke-1' },
            { value: 5, label: 'Ke-2' },
            { value: 9, label: 'Ke-3' },
            { value: 13, label: 'Ke-4' },
            { value: null, label: 'Ke-5' },
          ],
          step1: 'Hitung selisih dua bilangan berdekatan: 5 − 1 = 4, 9 − 5 = 4, 13 − 9 = 4.',
          step2: 'Polanya selalu bertambah +4 (pola bilangan membesar).',
          step3: 'Tambahkan 4 pada bilangan terakhir: 13 + 4 = 17.',
          success: 'Hebat! Selisihnya +4, sehingga bilangan ke-5 adalah 13 + 4 = 17.',
          allowInput: true,
        },
        {
          answer: 15,
          prompt: 'Tentukan bilangan ke-5 dari pola bilangan: 3, 6, 9, 12, ...',
          context: 'Aktivitas Kelompok 2.2 (Hal. 85)',
          caption: 'Pola Membesar: 3, 6, 9, 12, ?',
          steps: [
            { value: 3, label: 'Ke-1' },
            { value: 6, label: 'Ke-2' },
            { value: 9, label: 'Ke-3' },
            { value: 12, label: 'Ke-4' },
            { value: null, label: 'Ke-5' },
          ],
          step1: 'Cari bedanya: 6 − 3 = 3, 9 − 6 = 3, 12 − 9 = 3.',
          step2: 'Setiap urutan selalu bertambah +3.',
          step3: '12 + 3 = 15!',
          success: 'Tepat sekali! Pola 3, 6, 9, 12 selalu bertambah +3 sehingga berikutnya 15.',
          allowInput: true,
        },
        {
          answer: 22,
          prompt: 'Tentukan bilangan selanjutnya dari pola bilangan: 2, 7, 12, 17, ...',
          context: 'Contoh Soal 2.3 (Hal. 85–86)',
          caption: 'Pola Membesar: 2, 7, 12, 17, ?',
          steps: [
            { value: 2, label: 'Ke-1' },
            { value: 7, label: 'Ke-2' },
            { value: 12, label: 'Ke-3' },
            { value: 17, label: 'Ke-4' },
            { value: null, label: 'Ke-5' },
          ],
          step1: 'Hitung selisihnya: 7 − 2 = 5, 12 − 7 = 5, 17 − 12 = 5.',
          step2: 'Aturan polanya selalu bertambah +5.',
          step3: '17 + 5 = 22!',
          success: 'Mantap! Karena selalu bertambah +5, bilangan berikutnya adalah 22.',
          allowInput: true,
        },
        {
          answer: 30,
          prompt: 'Tentukan bilangan selanjutnya dari pola bilangan mengecil: 54, 48, 42, 36, ...',
          context: 'Contoh Soal 2.4 (Hal. 86)',
          caption: 'Pola Mengecil: 54, 48, 42, 36, ?',
          steps: [
            { value: 54, label: 'Ke-1' },
            { value: 48, label: 'Ke-2' },
            { value: 42, label: 'Ke-3' },
            { value: 36, label: 'Ke-4' },
            { value: null, label: 'Ke-5' },
          ],
          step1: 'Amati nilainya makin kecil. Cari selisihnya: 54 − 48 = 6, 48 − 42 = 6, 42 − 36 = 6.',
          step2: 'Aturan polanya selalu dikurangi 6 (−6).',
          step3: 'Kurangi bilangan terakhir dengan 6: 36 − 6 = 30!',
          success: 'Cermat! Pola mengecil berkurang −6 menghasilkan 36 − 6 = 30.',
          allowInput: true,
        },
        {
          answer: 20,
          prompt: 'Tentukan bilangan selanjutnya dari pola mengecil: 40, 35, 30, 25, ...',
          context: 'Latihan Pola Bilangan Mengecil (Hal. 86)',
          caption: 'Pola Mengecil: 40, 35, 30, 25, ?',
          steps: [
            { value: 40, label: 'Ke-1' },
            { value: 35, label: 'Ke-2' },
            { value: 30, label: 'Ke-3' },
            { value: 25, label: 'Ke-4' },
            { value: null, label: 'Ke-5' },
          ],
          step1: 'Hitung pengurangannya: 40 − 35 = 5, 35 − 30 = 5, 30 − 25 = 5.',
          step2: 'Setiap langkah berkurang −5.',
          step3: '25 − 5 = 20!',
          success: 'Benar! Karena selalu berkurang −5, bilangan selanjutnya adalah 20.',
          allowInput: true,
        },
      ],
      2: [
        {
          answer: 28,
          prompt: 'Amir memanen 10 stroberi (Hari 1), 16 (Hari 2), dan 22 (Hari 3). Berapa stroberi pada Hari KE-4?',
          context: 'Contoh Soal 2.5 Panen Stroberi Amir (Hal. 87)',
          caption: 'Stroberi Amir: 10, 16, 22, ?',
          steps: [
            { value: 10, label: 'Hari 1' },
            { value: 16, label: 'Hari 2' },
            { value: 22, label: 'Hari 3' },
            { value: null, label: 'Hari 4' },
          ],
          step1: 'Cari tambahan setiap hari: 16 − 10 = 6 dan 22 − 16 = 6.',
          step2: 'Setiap hari panen bertambah +6 buah stroberi.',
          step3: 'Hari ke-4 = 22 + 6 = 28 buah stroberi.',
          success: 'Keren! Karena bertambah +6 setiap hari, pada Hari ke-4 Amir memanen 28 stroberi.',
          allowInput: true,
        },
        {
          answer: 34,
          prompt: 'Melanjutkan panen stroberi Amir (10, 16, 22, 28, ...), berapa stroberi pada Hari KE-5?',
          context: 'Contoh Soal 2.5 Panen Stroberi Amir (Hal. 87)',
          caption: 'Stroberi Amir: 10, 16, 22, 28, ?',
          steps: [
            { value: 10, label: 'Hari 1' },
            { value: 16, label: 'Hari 2' },
            { value: 22, label: 'Hari 3' },
            { value: 28, label: 'Hari 4' },
            { value: null, label: 'Hari 5' },
          ],
          step1: 'Pola stroberi Amir bertambah +6 setiap hari.',
          step2: 'Hari ke-4 menghasilkan 28 stroberi.',
          step3: 'Hari ke-5 = 28 + 6 = 34 buah stroberi!',
          success: 'Tepat! 28 + 6 = 34 buah stroberi pada Hari ke-5.',
          allowInput: true,
        },
        {
          answer: 21,
          prompt: 'Diketahui pola 3, 6, 9, 12, ... Berapakah nilai pola bilangan pada urutan KE-7?',
          context: 'Aktivitas Kelompok 2.2 No. 4b (Hal. 85)',
          caption: 'Pola +3: 3, 6, 9, 12, 15, 18, ?',
          steps: [
            { value: 3, label: 'Ke-1' },
            { value: 6, label: 'Ke-2' },
            { value: 9, label: 'Ke-3' },
            { value: 12, label: 'Ke-4' },
            { value: null, label: 'Ke-7' },
          ],
          step1: 'Selisih polanya adalah +3 setiap urutan.',
          step2: 'Lanjutkan urutannya: ke-5 = 15, ke-6 = 18.',
          step3: 'Urutan ke-7 = 18 + 3 = 21!',
          success: 'Hebat! Urutan ke-7 dari pola 3, 6, 9, 12, ... adalah 21.',
          allowInput: true,
        },
        {
          answer: 35,
          prompt: 'Tentukan bilangan selanjutnya dari pola mengecil: 63, 56, 49, 42, ...',
          context: 'Latihan Pola Bilangan Mengecil (Hal. 86)',
          caption: 'Pola Mengecil: 63, 56, 49, 42, ?',
          steps: [
            { value: 63, label: 'Ke-1' },
            { value: 56, label: 'Ke-2' },
            { value: 49, label: 'Ke-3' },
            { value: 42, label: 'Ke-4' },
            { value: null, label: 'Ke-5' },
          ],
          step1: 'Hitung pengurangannya: 63 − 56 = 7 dan 56 − 49 = 7.',
          step2: 'Setiap langkah dikurangi 7 (−7).',
          step3: '42 − 7 = 35!',
          success: 'Benar sekali! 42 − 7 = 35.',
          allowInput: true,
        },
        {
          answer: 42,
          prompt: 'Tentukan bilangan selanjutnya dari pola membesar: 14, 21, 28, 35, ...',
          context: 'Latihan Pola Bilangan Membesar (Hal. 85–86)',
          caption: 'Pola Membesar: 14, 21, 28, 35, ?',
          steps: [
            { value: 14, label: 'Ke-1' },
            { value: 21, label: 'Ke-2' },
            { value: 28, label: 'Ke-3' },
            { value: 35, label: 'Ke-4' },
            { value: null, label: 'Ke-5' },
          ],
          step1: 'Hitung selisihnya: 21 − 14 = 7, 28 − 21 = 7, 35 − 28 = 7.',
          step2: 'Setiap langkah selalu bertambah +7.',
          step3: '35 + 7 = 42!',
          success: 'Mantap! Karena bertambah +7, bilangan berikutnya adalah 42.',
          allowInput: true,
        },
      ],
      3: [
        {
          answer: 46,
          prompt: 'Panen stroberi Amir mengikuti pola 10, 16, 22, ... Berapa banyak stroberi pada Hari KE-7?',
          context: 'Contoh Soal 2.5 Tantangan Hari ke-7 (Hal. 87)',
          caption: 'Hari 1 (10), Hari 2 (16), Hari 3 (22) → Hari 7 (?)',
          steps: [
            { value: 10, label: 'Hari 1' },
            { value: 16, label: 'Hari 2' },
            { value: 22, label: 'Hari 3' },
            { value: 28, label: 'Hari 4' },
            { value: null, label: 'Hari 7' },
          ],
          step1: 'Setiap hari bertambah +6 stroberi.',
          step2: 'Lanjutkan: Hari 4 = 28, Hari 5 = 34, Hari 6 = 40.',
          step3: 'Hari 7 = 40 + 6 = 46 buah stroberi!',
          success: 'Luar biasa! Pada hari ke-7, Amir memanen 46 buah stroberi.',
          allowInput: true,
        },
        {
          answer: 28,
          prompt: 'Isilah bilangan yang hilang di tengah pola: 12, 20, ..., 36, 44',
          context: 'Tantangan Pola Bilangan Membesar',
          caption: '12, 20, ?, 36, 44',
          steps: [
            { value: 12, label: 'Ke-1' },
            { value: 20, label: 'Ke-2' },
            { value: null, label: 'Ke-3' },
            { value: 36, label: 'Ke-4' },
            { value: 44, label: 'Ke-5' },
          ],
          step1: 'Cari bedanya dari pasangan yang berdekatan: 20 − 12 = 8 dan 44 − 36 = 8.',
          step2: 'Aturan polanya selalu bertambah +8.',
          step3: '20 + 8 = 28 (cek: 28 + 8 = 36, cocok!).',
          success: 'Cermat sekali! Bilangan yang hilang di tengah adalah 28.',
          allowInput: true,
        },
        {
          answer: 62,
          prompt: 'Isilah bilangan yang hilang di tengah pola mengecil: 80, 71, ..., 53, 44',
          context: 'Tantangan Pola Bilangan Mengecil',
          caption: '80, 71, ?, 53, 44',
          steps: [
            { value: 80, label: 'Ke-1' },
            { value: 71, label: 'Ke-2' },
            { value: null, label: 'Ke-3' },
            { value: 53, label: 'Ke-4' },
            { value: 44, label: 'Ke-5' },
          ],
          step1: 'Cari pengurangannya: 80 − 71 = 9 dan 53 − 44 = 9.',
          step2: 'Aturan polanya selalu dikurangi 9 (−9).',
          step3: '71 − 9 = 62 (cek: 62 − 9 = 53, cocok!).',
          success: 'Hebat! 71 − 9 = 62 cocok dengan urutan berikutnya 53.',
          allowInput: true,
        },
        {
          answer: 50,
          prompt: 'Diketahui pola bilangan: 5, 14, 23, 32, ... Berapakah bilangan pada urutan KE-6?',
          context: 'Tantangan Dua Langkah Pola Bilangan',
          caption: '5, 14, 23, 32, (?), Ke-6 (?)',
          steps: [
            { value: 5, label: 'Ke-1' },
            { value: 14, label: 'Ke-2' },
            { value: 23, label: 'Ke-3' },
            { value: 32, label: 'Ke-4' },
            { value: null, label: 'Ke-6' },
          ],
          step1: 'Hitung bedanya: 14 − 5 = 9, 23 − 14 = 9, 32 − 23 = 9.',
          step2: 'Urutan ke-5 = 32 + 9 = 41.',
          step3: 'Urutan ke-6 = 41 + 9 = 50!',
          success: 'Keren! Karena bertambah +9 tiap urutan, ke-5 = 41 dan ke-6 = 50.',
          allowInput: true,
        },
      ],
    };

    const poolSeq = seqByDiff[difficulty];
    const filteredSeq = poolSeq.filter((q) => !excludeNumbers.includes(q.answer));
    const chosenSeq = seededPick(filteredSeq.length > 0 ? filteredSeq : poolSeq, seed);
    const useInput = Boolean(chosenSeq.allowInput) && seed % 2 === 1;
    const ansStr = formatLambangBilangan(chosenSeq.answer);
    const distractors = new Set<string>([
      ansStr,
      formatLambangBilangan(chosenSeq.answer + 3),
      formatLambangBilangan(Math.max(1, chosenSeq.answer - 3)),
      formatLambangBilangan(chosenSeq.answer + 6),
      formatLambangBilangan(Math.max(1, chosenSeq.answer - 2)),
    ]);

    return {
      id: `q-${lessonId}-${difficulty}-${seed}`,
      lessonId,
      difficulty,
      kind: useInput ? 'pattern-number-input' : 'pattern-choice',
      prompt: chosenSeq.prompt,
      contextNote: chosenSeq.context,
      targetNumber: chosenSeq.answer,
      patternVisual: {
        variant: 'number-sequence',
        caption: chosenSeq.caption,
        numberSteps: chosenSeq.steps,
      },
      options: useInput ? undefined : deterministicShuffle(Array.from(distractors).slice(0, 4), seed + 61),
      correctAnswer: ansStr,
      acceptedAnswers: [String(chosenSeq.answer), ansStr],
      hints: [
        { stepNumber: 1, title: 'Cari selisih dua bilangan berdekatan', explanation: chosenSeq.step1, focusPlace: 'all' },
        { stepNumber: 2, title: 'Tentukan aturan tambah atau kurang', explanation: chosenSeq.step2, focusPlace: 'all' },
        { stepNumber: 3, title: 'Hitung bilangan yang ditanyakan', explanation: chosenSeq.step3, focusPlace: 'all' },
      ],
      successExplanation: chosenSeq.success,
    };
  }

  if (lessonId === 'pola-bilangan-genap-ganjil') {
    const evenOddByDiff: Record<
      DifficultyLevel,
      Array<{
        answerNum: number;
        answerText: string;
        options?: string[];
        prompt: string;
        context: string;
        caption: string;
        steps: Array<{ value: number | null; label?: string }>;
        step1: string;
        step2: string;
        step3: string;
        success: string;
        allowInput?: boolean;
      }>
    > = {
      1: [
        {
          answerNum: 10,
          answerText: '10',
          prompt: 'Lanjutkan pola bilangan genap berikut: 2, 4, 6, 8, ...',
          context: 'Smart MATIKA (Hal. 88) — Pola Bilangan Genap',
          caption: 'Bilangan Genap: 2, 4, 6, 8, ?',
          steps: [
            { value: 2, label: 'Ke-1' },
            { value: 4, label: 'Ke-2' },
            { value: 6, label: 'Ke-3' },
            { value: 8, label: 'Ke-4' },
            { value: null, label: 'Ke-5' },
          ],
          step1: 'Bilangan genap selalu habis dibagi 2.',
          step2: 'Selisih setiap bilangan genap berurutan adalah +2.',
          step3: '8 + 2 = 10!',
          success: 'Benar! Bilangan genap setelah 8 adalah 10.',
          allowInput: true,
        },
        {
          answerNum: 9,
          answerText: '9',
          prompt: 'Lanjutkan pola bilangan ganjil berikut: 1, 3, 5, 7, ...',
          context: 'Smart MATIKA (Hal. 88) — Pola Bilangan Ganjil',
          caption: 'Bilangan Ganjil: 1, 3, 5, 7, ?',
          steps: [
            { value: 1, label: 'Ke-1' },
            { value: 3, label: 'Ke-2' },
            { value: 5, label: 'Ke-3' },
            { value: 7, label: 'Ke-4' },
            { value: null, label: 'Ke-5' },
          ],
          step1: 'Bilangan ganjil tidak habis dibagi 2.',
          step2: 'Setiap langkah ke kanan bertambah +2 (3−1=2, 5−3=2, 7−5=2).',
          step3: '7 + 2 = 9!',
          success: 'Hebat! Bilangan ganjil setelah 7 adalah 9.',
          allowInput: true,
        },
        {
          answerNum: 8,
          answerText: '8',
          prompt: 'Di Ruang Bermain, kartu disusun berpola 2, 4, 6, ... Kartu ke-4 berisi bilangan berapa?',
          context: 'Ruang Bermain: Permainan Menyusun Kartu Pola (Hal. 88)',
          caption: 'Kartu Pola: 2, 4, 6, ?',
          steps: [
            { value: 2, label: 'Kartu 1' },
            { value: 4, label: 'Kartu 2' },
            { value: 6, label: 'Kartu 3' },
            { value: null, label: 'Kartu 4' },
          ],
          step1: 'Amati selisih antar kartu: 4 − 2 = 2 dan 6 − 4 = 2.',
          step2: 'Ini adalah pola bilangan genap bertambah +2.',
          step3: '6 + 2 = 8!',
          success: 'Mantap! Kartu ke-4 berisi angka 8.',
          allowInput: true,
        },
        {
          answerNum: 20,
          answerText: '20',
          prompt: 'Di Ruang Bermain, kartu disusun berpola 5, 10, 15, ... Kartu ke-4 berisi bilangan berapa?',
          context: 'Ruang Bermain: Permainan Menyusun Kartu Pola (Hal. 88)',
          caption: 'Kartu Pola: 5, 10, 15, ?',
          steps: [
            { value: 5, label: 'Kartu 1' },
            { value: 10, label: 'Kartu 2' },
            { value: 15, label: 'Kartu 3' },
            { value: null, label: 'Kartu 4' },
          ],
          step1: 'Hitung selisihnya: 10 − 5 = 5 dan 15 − 10 = 5.',
          step2: 'Aturan polanya selalu bertambah +5.',
          step3: '15 + 5 = 20!',
          success: 'Cermat! Kartu ke-4 pada pola +5 adalah 20.',
          allowInput: true,
        },
        {
          answerNum: 5,
          answerText: '5',
          prompt: 'Lanjutkan pola bilangan asli berikut: 1, 2, 3, 4, ...',
          context: 'Smart MATIKA (Hal. 88) — Pola Bilangan Asli',
          caption: 'Bilangan Asli: 1, 2, 3, 4, ?',
          steps: [
            { value: 1, label: 'Ke-1' },
            { value: 2, label: 'Ke-2' },
            { value: 3, label: 'Ke-3' },
            { value: 4, label: 'Ke-4' },
            { value: null, label: 'Ke-5' },
          ],
          step1: 'Bilangan asli dimulai dari 1 dan urut bertambah +1.',
          step2: '2 − 1 = 1, 3 − 2 = 1, 4 − 3 = 1.',
          step3: '4 + 1 = 5!',
          success: 'Benar! Urutan bilangan asli setelah 4 adalah 5.',
          allowInput: true,
        },
      ],
      2: [
        {
          answerNum: 20,
          answerText: '20',
          prompt: 'Tentukan bilangan genap berikutnya pada pola: 12, 14, 16, 18, ...',
          context: 'Pola Bilangan Genap (Hal. 88)',
          caption: '12, 14, 16, 18, ?',
          steps: [
            { value: 12, label: 'Ke-1' },
            { value: 14, label: 'Ke-2' },
            { value: 16, label: 'Ke-3' },
            { value: 18, label: 'Ke-4' },
            { value: null, label: 'Ke-5' },
          ],
          step1: 'Semua bilangannya adalah bilangan genap.',
          step2: 'Setiap bilangan bertambah +2.',
          step3: '18 + 2 = 20!',
          success: 'Tepat! Bilangan genap setelah 18 adalah 20.',
          allowInput: true,
        },
        {
          answerNum: 19,
          answerText: '19',
          prompt: 'Tentukan bilangan ganjil berikutnya pada pola: 11, 13, 15, 17, ...',
          context: 'Pola Bilangan Ganjil (Hal. 88)',
          caption: '11, 13, 15, 17, ?',
          steps: [
            { value: 11, label: 'Ke-1' },
            { value: 13, label: 'Ke-2' },
            { value: 15, label: 'Ke-3' },
            { value: 17, label: 'Ke-4' },
            { value: null, label: 'Ke-5' },
          ],
          step1: 'Semua bilangannya adalah bilangan ganjil.',
          step2: 'Setiap bilangan bertambah +2.',
          step3: '17 + 2 = 19!',
          success: 'Hebat! Bilangan ganjil setelah 17 adalah 19.',
          allowInput: true,
        },
        {
          answerNum: 15,
          answerText: '15',
          prompt: 'Permainan kartu pola mundur: 30, 25, 20, ... Kartu ke-4 berisi angka berapa?',
          context: 'Ruang Bermain: Tantangan Kartu Mundur (Hal. 88)',
          caption: 'Kartu Mundur: 30, 25, 20, ?',
          steps: [
            { value: 30, label: 'Kartu 1' },
            { value: 25, label: 'Kartu 2' },
            { value: 20, label: 'Kartu 3' },
            { value: null, label: 'Kartu 4' },
          ],
          step1: 'Nilainya mengecil: 30 − 25 = 5 dan 25 − 20 = 5.',
          step2: 'Setiap kartu berkurang −5.',
          step3: '20 − 5 = 15!',
          success: 'Keren! Kartu ke-4 adalah 20 − 5 = 15.',
          allowInput: true,
        },
        {
          answerNum: 22,
          answerText: 'Pola bilangan genap (bertambah +2)',
          options: [
            'Pola bilangan genap (bertambah +2)',
            'Pola bilangan ganjil (bertambah +2)',
            'Pola bilangan asli (bertambah +1)',
            'Pola bilangan mengecil (−2)',
          ],
          prompt: 'Susunan bilangan 2, 4, 6, 8, 10 termasuk jenis pola bilangan apa?',
          context: 'Smart MATIKA (Hal. 88)',
          caption: '2, 4, 6, 8, 10',
          steps: [
            { value: 2 },
            { value: 4 },
            { value: 6 },
            { value: 8 },
            { value: 10 },
          ],
          step1: 'Periksa apakah semua angkanya habis dibagi 2: 2, 4, 6, 8, 10 semuanya habis dibagi 2.',
          step2: 'Selisih antar angkanya adalah +2.',
          step3: 'Jadi ini adalah pola bilangan genap (bertambah +2).',
          success: 'Tepat sekali! 2, 4, 6, 8, 10 adalah pola bilangan genap.',
        },
        {
          answerNum: 21,
          answerText: 'Pola bilangan ganjil (bertambah +2)',
          options: [
            'Pola bilangan ganjil (bertambah +2)',
            'Pola bilangan genap (bertambah +2)',
            'Pola bilangan asli (bertambah +1)',
            'Pola bilangan kelipatan 5 (+5)',
          ],
          prompt: 'Susunan bilangan 1, 3, 5, 7, 9 termasuk jenis pola bilangan apa?',
          context: 'Smart MATIKA (Hal. 88)',
          caption: '1, 3, 5, 7, 9',
          steps: [
            { value: 1 },
            { value: 3 },
            { value: 5 },
            { value: 7 },
            { value: 9 },
          ],
          step1: 'Bilangan 1, 3, 5, 7, 9 tidak habis dibagi 2 (bersisa 1).',
          step2: 'Setiap langkah bertambah +2.',
          step3: 'Jadi ini adalah pola bilangan ganjil (bertambah +2).',
          success: 'Benar! 1, 3, 5, 7, 9 adalah pola bilangan ganjil.',
        },
      ],
      3: [
        {
          answerNum: 18,
          answerText: '18',
          prompt: 'Tentukan bilangan genap berikutnya pada pola mundur: 26, 24, 22, 20, ...',
          context: 'Tantangan Pola Genap Mengecil (Hal. 88)',
          caption: '26, 24, 22, 20, ?',
          steps: [
            { value: 26, label: 'Ke-1' },
            { value: 24, label: 'Ke-2' },
            { value: 22, label: 'Ke-3' },
            { value: 20, label: 'Ke-4' },
            { value: null, label: 'Ke-5' },
          ],
          step1: 'Ini pola bilangan genap yang mengecil (−2 tiap langkah).',
          step2: '26 − 2 = 24, 24 − 2 = 22, 22 − 2 = 20.',
          step3: '20 − 2 = 18!',
          success: 'Hebat! Bilangan genap sebelumnya adalah 18.',
          allowInput: true,
        },
        {
          answerNum: 25,
          answerText: '25',
          prompt: 'Isilah bilangan ganjil yang hilang: 21, 23, ..., 27, 29',
          context: 'Tantangan Pola Ganjil (Hal. 88)',
          caption: '21, 23, ?, 27, 29',
          steps: [
            { value: 21, label: 'Ke-1' },
            { value: 23, label: 'Ke-2' },
            { value: null, label: 'Ke-3' },
            { value: 27, label: 'Ke-4' },
            { value: 29, label: 'Ke-5' },
          ],
          step1: 'Pola bilangan ganjil bertambah +2 tiap langkah.',
          step2: 'Tambahkan 2 pada 23: 23 + 2 = 25.',
          step3: 'Cek: 25 + 2 = 27 (cocok!). Jadi jawabannya 25.',
          success: 'Cermat sekali! Bilangan ganjil yang hilang adalah 25.',
          allowInput: true,
        },
        {
          answerNum: 14,
          answerText: '14',
          prompt: 'Pada pola bilangan genap 2, 4, 6, 8, ... berapakah bilangan genap urutan KE-7?',
          context: 'Tantangan Smart MATIKA (Hal. 88)',
          caption: 'Genap: 2, 4, 6, 8, ... → Ke-7 (?)',
          steps: [
            { value: 2, label: 'Ke-1' },
            { value: 4, label: 'Ke-2' },
            { value: 6, label: 'Ke-3' },
            { value: 8, label: 'Ke-4' },
            { value: null, label: 'Ke-7' },
          ],
          step1: 'Lanjutkan pola genap (+2): ke-5 = 10, ke-6 = 12.',
          step2: 'Tambahkan 2 lagi untuk urutan ke-7.',
          step3: '12 + 2 = 14!',
          success: 'Luar biasa! Bilangan genap ke-7 adalah 14.',
          allowInput: true,
        },
        {
          answerNum: 13,
          answerText: '13',
          prompt: 'Pada pola bilangan ganjil 1, 3, 5, 7, ... berapakah bilangan ganjil urutan KE-7?',
          context: 'Tantangan Smart MATIKA (Hal. 88)',
          caption: 'Ganjil: 1, 3, 5, 7, ... → Ke-7 (?)',
          steps: [
            { value: 1, label: 'Ke-1' },
            { value: 3, label: 'Ke-2' },
            { value: 5, label: 'Ke-3' },
            { value: 7, label: 'Ke-4' },
            { value: null, label: 'Ke-7' },
          ],
          step1: 'Lanjutkan pola ganjil (+2): ke-5 = 9, ke-6 = 11.',
          step2: 'Tambahkan 2 lagi untuk urutan ke-7.',
          step3: '11 + 2 = 13!',
          success: 'Keren! Bilangan ganjil ke-7 adalah 13.',
          allowInput: true,
        },
      ],
    };

    const poolEO = evenOddByDiff[difficulty];
    const filteredEO = poolEO.filter((q) => !excludeNumbers.includes(q.answerNum));
    const chosenEO = seededPick(filteredEO.length > 0 ? filteredEO : poolEO, seed);
    const useInput = Boolean(chosenEO.allowInput) && !chosenEO.options && seed % 2 === 1;
    const numericDistractors = new Set<string>([
      chosenEO.answerText,
      String(chosenEO.answerNum + 1),
      String(chosenEO.answerNum + 2),
      String(Math.max(1, chosenEO.answerNum - 2)),
      String(chosenEO.answerNum + 4),
    ]);

    return {
      id: `q-${lessonId}-${difficulty}-${seed}`,
      lessonId,
      difficulty,
      kind: useInput ? 'pattern-number-input' : 'pattern-choice',
      prompt: chosenEO.prompt,
      contextNote: chosenEO.context,
      targetNumber: chosenEO.answerNum,
      patternVisual: {
        variant: 'number-sequence',
        caption: chosenEO.caption,
        numberSteps: chosenEO.steps,
      },
      options: useInput
        ? undefined
        : chosenEO.options
          ? deterministicShuffle(chosenEO.options, seed + 67)
          : deterministicShuffle(Array.from(numericDistractors).slice(0, 4), seed + 67),
      correctAnswer: chosenEO.answerText,
      acceptedAnswers: chosenEO.options ? [chosenEO.answerText] : [String(chosenEO.answerNum), chosenEO.answerText],
      hints: [
        { stepNumber: 1, title: 'Kenali jenis pola bilangannya', explanation: chosenEO.step1, focusPlace: 'all' },
        { stepNumber: 2, title: 'Tentukan besar lompatan angkanya', explanation: chosenEO.step2, focusPlace: 'all' },
        { stepNumber: 3, title: 'Temukan jawaban yang tepat', explanation: chosenEO.step3, focusPlace: 'all' },
      ],
      successExplanation: chosenEO.success,
    };
  }

  if (lessonId === 'penjumlahan-ratusan') {
    const add3ByDiff: Record<
      DifficultyLevel,
      Array<{
        a: number;
        b: number;
        story: string;
        mode: 'susun-panjang' | 'susun-pendek' | 'sifat';
        isCriticalCommutative?: boolean;
      }>
    > = {
      1: [
        {
          a: 534,
          b: 245,
          story: 'Gambar 3.1 (Hal. 102): Perpustakaan punya 534 buku bacaan & 245 buku pelajaran.',
          mode: 'susun-panjang',
        },
        {
          a: 543,
          b: 224,
          story: 'Contoh Soal 3.1 (Hal. 103): Penjumlahan ratusan cara bersusun pendek/samping.',
          mode: 'susun-pendek',
        },
        {
          a: 224,
          b: 543,
          story: 'Ayo, Berpikir Kritis (Hal. 103): Bandingkan 224 + 543 dengan 543 + 224!',
          mode: 'sifat',
          isCriticalCommutative: true,
        },
        {
          a: 312,
          b: 456,
          story: 'Latihan Penjumlahan Ratusan Tanpa Menyimpan (Hal. 102–103).',
          mode: 'susun-panjang',
        },
        {
          a: 421,
          b: 357,
          story: 'Latihan Penjumlahan Ratusan Cara Bersusun Pendek (Hal. 103).',
          mode: 'susun-pendek',
        },
      ],
      2: [
        {
          a: 246,
          b: 138,
          story: 'Penjumlahan ratusan dengan 1 kali menyimpan dari kolom satuan.',
          mode: 'susun-pendek',
        },
        {
          a: 357,
          b: 218,
          story: 'Penjumlahan ratusan cara bersusun panjang dengan menyimpan.',
          mode: 'susun-panjang',
        },
        {
          a: 274,
          b: 162,
          story: 'Penjumlahan ratusan dengan menyimpan dari puluhan ke ratusan.',
          mode: 'susun-pendek',
        },
        {
          a: 465,
          b: 253,
          story: 'Uraikan ratusan, puluhan, dan satuan lalu simpan 100 ke ratusan!',
          mode: 'susun-panjang',
        },
        {
          a: 329,
          b: 445,
          story: 'Hitung mulai dari satuan (9 + 5 = 14, simpan 1 ke puluhan).',
          mode: 'susun-pendek',
        },
      ],
      3: [
        {
          a: 294,
          b: 327,
          story: 'Contoh Soal 3.2 (Hal. 104–105): Menyimpan 2 kali di puluhan & ratusan!',
          mode: 'susun-pendek',
        },
        {
          a: 368,
          b: 275,
          story: 'Latihan Menyimpan 2 Kali (Hal. 104–105) dengan cara bersusun panjang.',
          mode: 'susun-panjang',
        },
        {
          a: 489,
          b: 356,
          story: 'Tantangan Menyimpan 2 Kali: hati-hati saat menjumlahkan simpanan!',
          mode: 'susun-pendek',
        },
        {
          a: 276,
          b: 468,
          story: 'Tantangan Menyimpan 2 Kali di satuan & puluhan.',
          mode: 'susun-pendek',
        },
        {
          a: 395,
          b: 437,
          story: 'Tantangan Penjumlahan Ratusan (< 1.000) dengan 2 kali menyimpan.',
          mode: 'susun-panjang',
        },
      ],
    };

    const poolAdd3 = add3ByDiff[difficulty];
    const filteredAdd3 = poolAdd3.filter((p) => !excludeNumbers.includes(p.a + p.b));
    const pair = seededPick(filteredAdd3.length > 0 ? filteredAdd3 : poolAdd3, seed);
    const sum = pair.a + pair.b;

    if (pair.isCriticalCommutative) {
      const correct = 'Ya, sama-sama 767 karena sifat pertukaran (komutatif)';
      return {
        id: `q-${lessonId}-${difficulty}-${seed}`,
        lessonId,
        difficulty,
        kind: 'critical-thinking',
        prompt: 'Apakah hasil 224 + 543 sama dengan hasil 543 + 224?',
        contextNote: pair.story,
        targetNumber: 767,
        additionVisual: {
          a: 224,
          b: 543,
          mode: 'sifat',
          propertyLabel: '224 + 543  =  543 + 224',
        },
        options: deterministicShuffle(
          [
            correct,
            'Tidak, karena 224 lebih kecil dari 543',
            'Tidak, hasilnya menjadi 776',
            'Ya, sama-sama 667',
          ],
          seed + 71,
        ),
        correctAnswer: correct,
        hints: [
          { stepNumber: 1, title: 'Hitung 543 + 224', explanation: '500+200=700, 40+20=60, 3+4=7 → 767.', focusPlace: 'all' },
          { stepNumber: 2, title: 'Hitung 224 + 543', explanation: '200+500=700, 20+40=60, 4+3=7 → 767.', focusPlace: 'all' },
          { stepNumber: 3, title: 'Ingat sifat komutatif', explanation: 'Pada penjumlahan, urutan bilangan boleh ditukar dan hasilnya tetap sama (767)!', focusPlace: 'all' },
        ],
        successExplanation: 'Tepat! Penjumlahan memiliki sifat komutatif (pertukaran), jadi 224 + 543 = 543 + 224 = 767.',
      };
    }

    const aInfo = uraiNilaiTempat(pair.a);
    const bInfo = uraiNilaiTempat(pair.b);
    const unitSum = aInfo.satuan + bInfo.satuan;
    const carryToTens = unitSum >= 10 ? 1 : 0;
    const tensDigitSum = aInfo.puluhan + bInfo.puluhan + carryToTens;
    const carryToHundreds = tensDigitSum >= 10 ? 1 : 0;
    const hundredsDigitSum = aInfo.ratusan + bInfo.ratusan + carryToHundreds;
    const useInput = seed % 2 === 1;
    const ansStr = formatLambangBilangan(sum);
    const distractors = new Set<string>([
      ansStr,
      formatLambangBilangan(sum + 10),
      formatLambangBilangan(Math.max(100, sum - 10)),
      formatLambangBilangan(sum + 100 <= 999 ? sum + 100 : sum - 100),
      formatLambangBilangan(Math.max(100, sum - 1)),
    ]);

    return {
      id: `q-${lessonId}-${difficulty}-${seed}`,
      lessonId,
      difficulty,
      kind: useInput ? 'addition-input' : 'addition-compute',
      prompt: `Hitunglah hasil penjumlahan ratusan: ${pair.a} + ${pair.b} = ...`,
      contextNote: pair.story,
      targetNumber: sum,
      additionVisual: {
        a: pair.a,
        b: pair.b,
        mode: pair.mode,
        showCarryHint: carryToTens === 1 || carryToHundreds === 1,
      },
      options: useInput ? undefined : deterministicShuffle(Array.from(distractors).slice(0, 4), seed + 73),
      correctAnswer: ansStr,
      acceptedAnswers: [String(sum), ansStr],
      hints: [
        {
          stepNumber: 1,
          title: 'Jumlahkan kolom Satuan (kanan)',
          explanation:
            carryToTens === 1
              ? `${aInfo.satuan} + ${bInfo.satuan} = ${unitSum}. Tulis ${unitSum % 10} di satuan, simpan 1 ke puluhan.`
              : `${aInfo.satuan} + ${bInfo.satuan} = ${unitSum} (tidak menyimpan).`,
          focusPlace: 'satuan',
        },
        {
          stepNumber: 2,
          title: 'Jumlahkan kolom Puluhan (tengah)',
          explanation:
            carryToHundreds === 1
              ? `${carryToTens === 1 ? '1 + ' : ''}${aInfo.puluhan} + ${bInfo.puluhan} = ${tensDigitSum}. Tulis ${tensDigitSum % 10} di puluhan, simpan 1 ke ratusan.`
              : `${carryToTens === 1 ? '1 + ' : ''}${aInfo.puluhan} + ${bInfo.puluhan} = ${tensDigitSum} puluhan.`,
          focusPlace: 'puluhan',
        },
        {
          stepNumber: 3,
          title: 'Jumlahkan Ratusan & gabungkan',
          explanation: `${carryToHundreds === 1 ? '1 + ' : ''}${aInfo.ratusan} + ${bInfo.ratusan} = ${hundredsDigitSum} ratusan. Jadi ${pair.a} + ${pair.b} = ${ansStr}.`,
          focusPlace: 'ratusan',
        },
      ],
      successExplanation: `Hebat! ${pair.a} + ${pair.b} = ${ansStr}.`,
    };
  }

  if (lessonId === 'pengurangan-ratusan') {
    const sub3ByDiff: Record<
      DifficultyLevel,
      Array<{
        a: number;
        b: number;
        story: string;
        mode: 'susun-panjang' | 'susun-pendek' | 'cara-samping';
      }>
    > = {
      1: [
        {
          a: 750,
          b: 240,
          story: 'Gambar 3.2 (Hal. 105): Luas sawah 750 m², dijual 240 m². Berapa m² tersisa?',
          mode: 'susun-panjang',
        },
        {
          a: 336,
          b: 215,
          story: 'Aktivitas Mandiri 3.1 (Hal. 106): 336 gelas air kerja bakti, 215 sudah dibagikan.',
          mode: 'susun-pendek',
        },
        {
          a: 684,
          b: 352,
          story: 'Latihan Pengurangan Ratusan Tanpa Meminjam (Hal. 105–106).',
          mode: 'susun-panjang',
        },
        {
          a: 879,
          b: 426,
          story: 'Latihan Pengurangan Ratusan Cara Samping (Hal. 106).',
          mode: 'cara-samping',
        },
        {
          a: 596,
          b: 243,
          story: 'Latihan Pengurangan Ratusan Cara Bersusun Pendek (Hal. 106).',
          mode: 'susun-pendek',
        },
      ],
      2: [
        {
          a: 452,
          b: 127,
          story: 'Pengurangan ratusan dengan 1 kali meminjam dari puluhan.',
          mode: 'susun-pendek',
        },
        {
          a: 643,
          b: 218,
          story: 'Uraikan puluhan untuk membantu pengurangan satuan.',
          mode: 'susun-panjang',
        },
        {
          a: 528,
          b: 263,
          story: 'Satuan cukup (8 − 3), tetapi puluhan meminjam 1 ratusan!',
          mode: 'susun-pendek',
        },
        {
          a: 735,
          b: 382,
          story: 'Pinjam 100 dari ratusan agar puluhan bisa dikurangi 80.',
          mode: 'susun-panjang',
        },
        {
          a: 681,
          b: 246,
          story: 'Pinjam 1 puluhan agar satuan 1 menjadi 11 lalu kurangi 6.',
          mode: 'susun-pendek',
        },
      ],
      3: [
        {
          a: 512,
          b: 387,
          story: 'Contoh Soal 3.3 (Hal. 107): Urai 512 = 400 + 100 + 12 (meminjam 2 kali!).',
          mode: 'susun-panjang',
        },
        {
          a: 623,
          b: 278,
          story: 'Tantangan Meminjam 2 Kali (Hal. 107) dengan cara bersusun pendek.',
          mode: 'susun-pendek',
        },
        {
          a: 714,
          b: 469,
          story: 'Tantangan Meminjam 2 Kali dengan cara bersusun panjang.',
          mode: 'susun-panjang',
        },
        {
          a: 831,
          b: 475,
          story: 'Tantangan Pengurangan Ratusan: satuan dan puluhan sama-sama meminjam.',
          mode: 'susun-pendek',
        },
        {
          a: 642,
          b: 285,
          story: 'Tantangan Pengurangan Ratusan dengan 2 kali meminjam.',
          mode: 'susun-pendek',
        },
      ],
    };

    const poolSub3 = sub3ByDiff[difficulty];
    const filteredSub3 = poolSub3.filter((p) => !excludeNumbers.includes(p.a - p.b));
    const pair = seededPick(filteredSub3.length > 0 ? filteredSub3 : poolSub3, seed);
    const diffVal = pair.a - pair.b;
    const aInfo = uraiNilaiTempat(pair.a);
    const bInfo = uraiNilaiTempat(pair.b);
    const borrowUnits = aInfo.satuan < bInfo.satuan;
    const tensAfterUnitBorrow = aInfo.puluhan - (borrowUnits ? 1 : 0);
    const borrowTens = tensAfterUnitBorrow < bInfo.puluhan;
    const adjHundreds = aInfo.ratusan - (borrowTens ? 1 : 0);
    const adjTens = tensAfterUnitBorrow + (borrowTens ? 10 : 0);
    const adjUnits = aInfo.satuan + (borrowUnits ? 10 : 0);
    const useInput = seed % 2 === 1;
    const ansStr = formatLambangBilangan(diffVal);
    const distractors = new Set<string>([
      ansStr,
      formatLambangBilangan(diffVal + 10),
      formatLambangBilangan(Math.max(10, diffVal - 10)),
      formatLambangBilangan(diffVal + 100),
      formatLambangBilangan(Math.max(10, diffVal - 2)),
    ]);

    return {
      id: `q-${lessonId}-${difficulty}-${seed}`,
      lessonId,
      difficulty,
      kind: useInput ? 'subtraction-input' : 'subtraction-compute',
      prompt: `Hitunglah hasil pengurangan ratusan: ${pair.a} − ${pair.b} = ...`,
      contextNote: pair.story,
      targetNumber: diffVal,
      subtractionVisual: {
        a: pair.a,
        b: pair.b,
        mode: pair.mode,
        showBorrowHint: borrowUnits || borrowTens,
      },
      options: useInput ? undefined : deterministicShuffle(Array.from(distractors).slice(0, 4), seed + 79),
      correctAnswer: ansStr,
      acceptedAnswers: [String(diffVal), ansStr],
      hints: [
        {
          stepNumber: 1,
          title: 'Kurangi kolom Satuan (kanan)',
          explanation: borrowUnits
            ? `${aInfo.satuan} < ${bInfo.satuan}, jadi pinjam 1 puluhan: ${adjUnits} − ${bInfo.satuan} = ${adjUnits - bInfo.satuan}.`
            : `${aInfo.satuan} − ${bInfo.satuan} = ${aInfo.satuan - bInfo.satuan} satuan.`,
          focusPlace: 'satuan',
        },
        {
          stepNumber: 2,
          title: 'Kurangi kolom Puluhan (tengah)',
          explanation: borrowTens
            ? `Sisa puluhan ${tensAfterUnitBorrow} < ${bInfo.puluhan}, pinjam 1 ratusan sehingga ${adjTens} − ${bInfo.puluhan} = ${adjTens - bInfo.puluhan} puluhan.`
            : `${adjTens} − ${bInfo.puluhan} = ${adjTens - bInfo.puluhan} puluhan.`,
          focusPlace: 'puluhan',
        },
        {
          stepNumber: 3,
          title: 'Kurangi Ratusan & gabungkan',
          explanation: `${adjHundreds} − ${bInfo.ratusan} = ${adjHundreds - bInfo.ratusan} ratusan. Jadi ${pair.a} − ${pair.b} = ${ansStr}.`,
          focusPlace: 'ratusan',
        },
      ],
      successExplanation: `Cermat! ${pair.a} − ${pair.b} = ${ansStr}.`,
    };
  }

  if (lessonId === 'nilai-hilang-ratusan') {
    const miss3ByDiff: Record<
      DifficultyLevel,
      Array<{
        answer: number;
        left: number | null;
        right: number | null;
        result: number;
        operator: '+' | '-';
        prompt: string;
        context: string;
        storyLabel: string;
        inverseExpression: string;
        step1: string;
        step2: string;
        step3: string;
        success: string;
        isCriticalNonCommutative?: boolean;
      }>
    > = {
      1: [
        {
          answer: 31,
          left: 57,
          right: null,
          result: 88,
          operator: '+',
          prompt: 'Tentukan bilangan yang belum diketahui pada: 57 + ... = 88',
          context: 'Contoh Kalimat Matematika a (Hal. 107–108)',
          storyLabel: 'Penjumlahan Nilai Hilang (Hal. 107–108)',
          inverseExpression: '88 − 57 = 31',
          step1: 'Ini adalah kalimat penjumlahan dengan satu bagian belum diketahui.',
          step2: 'Gunakan operasi kebalikan penjumlahan yaitu pengurangan: 88 − 57.',
          step3: '88 − 57 = 31 (cek: 57 + 31 = 88, benar!).',
          success: 'Hebat! Karena 88 − 57 = 31, maka 57 + 31 = 88.',
        },
        {
          answer: 31,
          left: null,
          right: 57,
          result: 88,
          operator: '+',
          prompt: 'Ayo Berpikir Kritis: Tentukan nilai titik-titik pada ... + 57 = 88',
          context: 'Ayo, Berpikir Kritis (Hal. 108)',
          storyLabel: 'Posisi Depan Hilang pada Penjumlahan',
          inverseExpression: '88 − 57 = 31',
          step1: 'Penjumlahan bersifat pertukaran (komutatif), sehingga ... + 57 = 88 sama dengan 57 + ... = 88.',
          step2: 'Gunakan pengurangan kebalikannya: 88 − 57.',
          step3: '88 − 57 = 31!',
          success: 'Tepat! Posisi yang ditukar pada penjumlahan tetap menghasilkan 31.',
        },
        {
          answer: 25,
          left: 125,
          right: null,
          result: 100,
          operator: '-',
          prompt: 'Tentukan bilangan pengurang yang belum diketahui: 125 − ___ = 100',
          context: 'Contoh Kalimat Matematika c (Hal. 107–108)',
          storyLabel: 'Pengurangan Nilai Hilang di Tengah',
          inverseExpression: '125 − 100 = 25',
          step1: 'Angka di depan (125) adalah bilangan terbesar.',
          step2: 'Untuk mencari angka pengurang di tengah, kurangkan 125 − 100.',
          step3: '125 − 100 = 25 (cek: 125 − 25 = 100, cocok!).',
          success: 'Cermat! 125 − 25 = 100.',
        },
        {
          answer: 100,
          left: 85,
          right: null,
          result: 185,
          operator: '+',
          prompt: 'Fatma punya 85 manik, lalu diberi ibu hingga menjadi 185 manik. Berapa manik dari ibu? (85 + ... = 185)',
          context: 'Aktivitas Mandiri 3.2 No. 2a (Hal. 109)',
          storyLabel: 'Cerita Manik-Manik Fatma (Hal. 109)',
          inverseExpression: '185 − 85 = 100',
          step1: 'Tuliskan kalimat matematikanya: 85 + ... = 185.',
          step2: 'Gunakan kebalikan penjumlahan: 185 − 85.',
          step3: '185 − 85 = 100 manik-manik!',
          success: 'Mantap! Ibu memberi Fatma 100 manik-manik (85 + 100 = 185).',
        },
        {
          answer: 53,
          left: 95,
          right: null,
          result: 42,
          operator: '-',
          prompt: 'Di parkiran ada 95 mobil. Setelah beberapa mobil keluar, tersisa 42 mobil. Berapa mobil yang keluar? (95 − ... = 42)',
          context: 'Aktivitas Mandiri 3.2 No. 2b (Hal. 109)',
          storyLabel: 'Cerita Tempat Parkir (Hal. 109)',
          inverseExpression: '95 − 42 = 53',
          step1: 'Kalimat matematikanya: 95 − ... = 42.',
          step2: 'Kurangkan jumlah awal dengan sisanya: 95 − 42.',
          step3: '95 − 42 = 53 mobil!',
          success: 'Benar sekali! Ada 53 mobil yang keluar dari tempat parkir.',
        },
      ],
      2: [
        {
          answer: 299,
          left: null,
          right: 187,
          result: 112,
          operator: '-',
          prompt: 'Tentukan bilangan dalam kotak pada: □ − 187 = 112',
          context: 'Contoh Kalimat Matematika b (Hal. 107–108)',
          storyLabel: 'Nilai Hilang di Depan Pengurangan',
          inverseExpression: '112 + 187 = 299',
          step1: 'Karena angka di depan tanda kurang hilang, angka itu adalah bilangan paling besar.',
          step2: 'Gunakan kebalikan pengurangan yaitu penjumlahan: 112 + 187.',
          step3: '112 + 187 = 299 (cek: 299 − 187 = 112, tepat!).',
          success: 'Luar biasa! Karena 112 + 187 = 299, maka 299 − 187 = 112.',
        },
        {
          answer: 75,
          left: 187,
          right: null,
          result: 112,
          operator: '-',
          prompt: 'Ayo Berpikir Kritis: Sekarang posisi kotak dipindah! Tentukan □ pada 187 − □ = 112',
          context: 'Ayo, Berpikir Kritis (Hal. 108)',
          storyLabel: 'Bandingkan dengan □ − 187 = 112',
          inverseExpression: '187 − 112 = 75',
          step1: 'Hati-hati! Sekarang 187 berada di depan (bilangan terbesar).',
          step2: 'Untuk mencari angka pengurang, hitung 187 − 112.',
          step3: '187 − 112 = 75 (berbeda jauh dari 299!).',
          success: 'Cermat sekali! 187 − 75 = 112. Urutan pada pengurangan sangat penting!',
        },
        {
          answer: 225,
          left: null,
          right: 125,
          result: 100,
          operator: '-',
          prompt: 'Ayo Berpikir Kritis: Tentukan bilangan yang belum diketahui pada ___ − 125 = 100',
          context: 'Ayo, Berpikir Kritis (Hal. 109)',
          storyLabel: 'Nilai Awal Hilang pada Pengurangan',
          inverseExpression: '100 + 125 = 225',
          step1: 'Angka sebelum tanda kurang belum diketahui (bilangan paling besar).',
          step2: 'Gunakan kebalikannya dengan menjumlahkan: 100 + 125.',
          step3: '100 + 125 = 225 (cek: 225 − 125 = 100!).',
          success: 'Hebat! 225 − 125 = 100.',
        },
        {
          answer: 335,
          left: 240,
          right: null,
          result: 575,
          operator: '+',
          prompt: 'Tentukan bilangan yang belum diketahui: 240 + □ = 575',
          context: 'Latihan Kalimat Matematika Ratusan (Hal. 108–109)',
          storyLabel: 'Penjumlahan Ratusan Nilai Hilang',
          inverseExpression: '575 − 240 = 335',
          step1: 'Gunakan kebalikan penjumlahan yaitu pengurangan.',
          step2: 'Hitung 575 − 240 (500−200=300, 70−40=30, 5−0=5).',
          step3: 'Hasilnya 335!',
          success: 'Tepat! 240 + 335 = 575.',
        },
        {
          answer: 245,
          left: 460,
          right: null,
          result: 215,
          operator: '-',
          prompt: 'Tentukan bilangan yang belum diketahui: 460 − □ = 215',
          context: 'Latihan Kalimat Matematika Ratusan (Hal. 108–109)',
          storyLabel: 'Pengurangan Ratusan Nilai Hilang',
          inverseExpression: '460 − 215 = 245',
          step1: 'Bilangan di tengah (pengurang) dicari dengan 460 − 215.',
          step2: 'Satuan 0 meminjam 1 puluhan → 10 − 5 = 5; puluhan 5 − 1 = 4; ratusan 4 − 2 = 2.',
          step3: 'Hasilnya 245!',
          success: 'Keren! 460 − 245 = 215.',
        },
      ],
      3: [
        {
          answer: 299,
          left: null,
          right: 187,
          result: 112,
          operator: '-',
          prompt: 'Mengapa jawaban □ − 187 = 112 (yaitu 299) BERBEDA dengan 187 − □ = 112 (yaitu 75)?',
          context: 'Refleksi Ayo, Berpikir Kritis (Hal. 108–109)',
          storyLabel: 'Analisis Sifat Pengurangan',
          inverseExpression: '□ − 187 = 112 (299) ≠ 187 − □ = 112 (75)',
          step1: 'Bandingkan penjumlahan (57 + ... = 88) dengan pengurangan (□ − 187 = 112).',
          step2: 'Pada penjumlahan, posisi boleh ditukar (komutatif), sedangkan pada pengurangan tidak boleh ditukar.',
          step3: 'Jika posisi depan hilang kita menjumlahkan, tetapi jika posisi tengah hilang kita mengurangkan.',
          success: 'Luar biasa! Pengurangan tidak bersifat komutatif, sehingga posisi kotak mengubah cara menghitungnya.',
          isCriticalNonCommutative: true,
        },
        {
          answer: 347,
          left: null,
          right: 265,
          result: 612,
          operator: '+',
          prompt: 'Tentukan bilangan ratusan yang hilang: □ + 265 = 612',
          context: 'Tantangan Kalimat Matematika Ratusan',
          storyLabel: 'Penjumlahan Ratusan dengan Meminjam',
          inverseExpression: '612 − 265 = 347',
          step1: 'Gunakan operasi kebalikan penjumlahan: 612 − 265.',
          step2: 'Urai 612 = 500 + 100 + 12 agar mudah dikurangi 200 + 60 + 5.',
          step3: '(500−200) + (100−60) + (12−5) = 300 + 40 + 7 = 347!',
          success: 'Mantap! 347 + 265 = 612.',
        },
        {
          answer: 623,
          left: null,
          right: 248,
          result: 375,
          operator: '-',
          prompt: 'Tentukan bilangan awal yang hilang: □ − 248 = 375',
          context: 'Tantangan Kalimat Matematika Ratusan',
          storyLabel: 'Pengurangan Ratusan Nilai Awal Hilang',
          inverseExpression: '375 + 248 = 623',
          step1: 'Karena bilangan awal hilang pada pengurangan, gunakan penjumlahan: 375 + 248.',
          step2: 'Satuan 5+8=13 (simpan 1), puluhan 1+7+4=12 (simpan 1), ratusan 1+3+2=6.',
          step3: 'Hasilnya 623!',
          success: 'Hebat! 623 − 248 = 375.',
        },
        {
          answer: 335,
          left: 520,
          right: null,
          result: 185,
          operator: '-',
          prompt: 'Tentukan bilangan pengurang yang hilang: 520 − □ = 185',
          context: 'Tantangan Kalimat Matematika Ratusan',
          storyLabel: 'Pengurangan Ratusan dengan Meminjam 2 Kali',
          inverseExpression: '520 − 185 = 335',
          step1: 'Cari pengurang dengan menghitung 520 − 185.',
          step2: 'Urai 520 = 400 + 110 + 10 lalu kurangi 100 + 80 + 5.',
          step3: '(400−100) + (110−80) + (10−5) = 335!',
          success: 'Cermat sekali! 520 − 335 = 185.',
        },
      ],
    };

    const poolMiss3 = miss3ByDiff[difficulty];
    const filteredMiss3 = poolMiss3.filter((q) => !excludeNumbers.includes(q.answer));
    const chosenM = seededPick(filteredMiss3.length > 0 ? filteredMiss3 : poolMiss3, seed);

    if (chosenM.isCriticalNonCommutative) {
      const correct = 'Karena pengurangan tidak bersifat komutatif (urutan angka mengubah cara hitung)';
      return {
        id: `q-${lessonId}-${difficulty}-${seed}`,
        lessonId,
        difficulty,
        kind: 'critical-thinking',
        prompt: chosenM.prompt,
        contextNote: chosenM.context,
        targetNumber: chosenM.answer,
        missingValueVisual: {
          left: chosenM.left,
          right: chosenM.right,
          result: chosenM.result,
          operator: chosenM.operator,
          storyLabel: chosenM.storyLabel,
          inverseExpression: chosenM.inverseExpression,
        },
        options: deterministicShuffle(
          [
            correct,
            'Karena 187 lebih besar daripada 112 sehingga harus selalu dijumlahkan',
            'Sebenarnya hasilnya sama, hanya beda tanda kotaknya',
            'Karena semua pengurangan harus menggunakan cara bersusun panjang',
          ],
          seed + 83,
        ),
        correctAnswer: correct,
        hints: [
          { stepNumber: 1, title: 'Bandingkan posisi kotak', explanation: chosenM.step1, focusPlace: 'all' },
          { stepNumber: 2, title: 'Ingat sifat operasi hitung', explanation: chosenM.step2, focusPlace: 'all' },
          { stepNumber: 3, title: 'Simpulkan perbedaannya', explanation: chosenM.step3, focusPlace: 'all' },
        ],
        successExplanation: chosenM.success,
      };
    }

    const useInput = seed % 2 === 1;
    const ansStr = formatLambangBilangan(chosenM.answer);
    const distractors = new Set<string>([
      ansStr,
      formatLambangBilangan(chosenM.answer + 10),
      formatLambangBilangan(Math.max(1, chosenM.answer - 10)),
      formatLambangBilangan(chosenM.answer + 20),
      formatLambangBilangan(Math.max(1, chosenM.answer - 5)),
    ]);

    return {
      id: `q-${lessonId}-${difficulty}-${seed}`,
      lessonId,
      difficulty,
      kind: useInput ? 'missing-value-input' : 'missing-value-choice',
      prompt: chosenM.prompt,
      contextNote: chosenM.context,
      targetNumber: chosenM.answer,
      missingValueVisual: {
        left: chosenM.left,
        right: chosenM.right,
        result: chosenM.result,
        operator: chosenM.operator,
        storyLabel: chosenM.storyLabel,
        inverseExpression: chosenM.inverseExpression,
      },
      options: useInput ? undefined : deterministicShuffle(Array.from(distractors).slice(0, 4), seed + 89),
      correctAnswer: ansStr,
      acceptedAnswers: [String(chosenM.answer), ansStr],
      hints: [
        { stepNumber: 1, title: 'Amati posisi kotak yang hilang', explanation: chosenM.step1, focusPlace: 'all' },
        { stepNumber: 2, title: 'Tentukan operasi kebalikannya', explanation: chosenM.step2, focusPlace: 'all' },
        { stepNumber: 3, title: 'Hitung & periksa kembali', explanation: chosenM.step3, focusPlace: 'all' },
      ],
      successExplanation: chosenM.success,
    };
  }

  if (lessonId === 'kubus-nilai-tempat') {
    const isPlaceValueSpot = difficulty === 3 && seed % 2 === 1 && target < 1000;
    if (isPlaceValueSpot) {
      const askZero = info.puluhan === 0;
      const placeAnswer = askZero ? 'Puluhan' : 'Ratusan';
      const digit = askZero ? 0 : info.ratusan;
      return {
        id: `q-${lessonId}-${difficulty}-${seed}`,
        lessonId,
        difficulty,
        kind: 'place-value-spot',
        prompt: `Pada bilangan ${info.formattedNumber}, nilai tempat apa yang ditempati angka ${digit}?`,
        contextNote: 'Ingat urutan dari kiri: Ratusan, Puluhan, Satuan.',
        targetNumber: target,
        options: ['Ribuan', 'Ratusan', 'Puluhan', 'Satuan'],
        correctAnswer: placeAnswer,
        hints: [
          {
            stepNumber: 1,
            title: 'Amati posisi 3 angka',
            explanation: `Bilangan ${info.formattedNumber} terdiri atas 3 angka: ${info.ratusan} (kiri), ${info.puluhan} (tengah), dan ${info.satuan} (kanan).`,
            focusPlace: 'all',
          },
          {
            stepNumber: 2,
            title: 'Cocokkan nama tempatnya',
            explanation: 'Posisi paling kiri = Ratusan, tengah = Puluhan, paling kanan = Satuan.',
            focusPlace: askZero ? 'puluhan' : 'ratusan',
          },
          {
            stepNumber: 3,
            title: 'Temukan jawabannya',
            explanation: `Angka ${digit} berada di posisi ${askZero ? 'tengah' : 'paling kiri'}, sehingga menempati nilai tempat ${placeAnswer}.`,
            focusPlace: askZero ? 'puluhan' : 'ratusan',
          },
        ],
        successExplanation: `Benar! Pada ${info.formattedNumber}, angka ${digit} menempati nilai tempat ${placeAnswer}.`,
      };
    }

    return {
      id: `q-${lessonId}-${difficulty}-${seed}`,
      lessonId,
      difficulty,
      kind: 'cube-count',
      prompt: 'Hitung banyak seluruh kubus satuan pada gambar di bawah ini!',
      contextNote: '1 papan biru = 100, 1 batang hijau = 10, 1 kubus oranye = 1.',
      targetNumber: target,
      cubeVisual: {
        ratusan: target === 1000 ? 10 : info.ratusan,
        puluhan: info.puluhan,
        satuan: info.satuan,
      },
      options: generateNumberChoiceDistractors(target, seed + 7),
      correctAnswer: info.formattedNumber,
      acceptedAnswers: [String(target), info.formattedNumber],
      hints: buildStepHints(target, 'cube'),
      successExplanation:
        target === 1000
          ? 'Hebat! 10 papan ratusan = 1.000 satuan (seribu).'
          : `Tepat sekali! ${info.ratusan} ratusan + ${info.puluhan} puluhan + ${info.satuan} satuan = ${info.formattedNumber} (${info.wordForm}).`,
    };
  }

  if (lessonId === 'membaca-bilangan') {
    const stories = [
      `Di perpustakaan Dayu terdapat ${info.formattedNumber} buku pada sebuah rak.`,
      `Papan penunjuk jalan menunjukkan jarak ${info.formattedNumber} meter menuju sekolah.`,
      `Pada tabel bilangan kelas 3 tertulis angka ${info.formattedNumber}.`,
    ];
    return {
      id: `q-${lessonId}-${difficulty}-${seed}`,
      lessonId,
      difficulty,
      kind: 'read-number-choice',
      prompt: `Bagaimana cara membaca bilangan ${info.formattedNumber}?`,
      contextNote: seededPick(stories, seed),
      targetNumber: target,
      options: generateReadDistractors(target, seed + 13),
      correctAnswer: terbilangKapital(target),
      acceptedAnswers: [terbilang(target), terbilangKapital(target)],
      hints: buildStepHints(target, 'read'),
      successExplanation: `Keren! Bilangan ${info.formattedNumber} dibaca "${terbilangKapital(target)}".`,
    };
  }

  if (lessonId === 'menulis-bilangan') {
    const duckContext = [
      `Di kandang peternakan Kakek Amir terdapat ${info.wordForm} ekor bebek.`,
      `Tuliskan lambang bilangan yang tepat dari nama bilangan di bawah ini.`,
      `Bantu Dayu menuliskan lambang bilangan untuk "${terbilangKapital(target)}".`,
    ];
    return {
      id: `q-${lessonId}-${difficulty}-${seed}`,
      lessonId,
      difficulty,
      kind: 'write-number-digits',
      prompt: `Tuliskan lambang bilangan dari: "${terbilangKapital(target)}"`,
      contextNote: seededPick(duckContext, seed),
      targetNumber: target,
      correctAnswer: info.formattedNumber,
      acceptedAnswers: [String(target), info.formattedNumber],
      hints: buildStepHints(target, 'write'),
      successExplanation: `Cermat! "${terbilangKapital(target)}" ditulis dengan lambang bilangan ${info.formattedNumber}.`,
    };
  }

  if (lessonId === 'bentuk-panjang') {
    // Lesson 4: bentuk-panjang (Smart MATIKA + critical thinking on level 3)
    if (difficulty === 3 && seed % 3 === 0) {
      return {
        id: `q-${lessonId}-${difficulty}-${seed}`,
        lessonId,
        difficulty,
        kind: 'critical-thinking',
        prompt: 'Apakah 300 + 300 + 70 + 5 bernilai sama dengan 600 + 70 + 5?',
        contextNote: 'Tantangan Berpikir Kritis (Hal. 11 Aktivitas Mandiri 1.1)',
        targetNumber: 675,
        options: [
          'Ya, sama-sama bernilai 675 (enam ratus tujuh puluh lima)',
          'Tidak, karena jumlah angkanya lebih banyak',
          'Tidak, hasilnya menjadi 3.375',
          'Ya, sama-sama bernilai 375',
        ],
        correctAnswer: 'Ya, sama-sama bernilai 675 (enam ratus tujuh puluh lima)',
        hints: [
          {
            stepNumber: 1,
            title: 'Jumlahkan bagian ratusannya dulu',
            explanation: '300 + 300 hasilnya sama dengan 600.',
            focusPlace: 'ratusan',
          },
          {
            stepNumber: 2,
            title: 'Tambahkan puluhan dan satuannya',
            explanation: '600 + 70 + 5 = 675.',
            focusPlace: 'all',
          },
          {
            stepNumber: 3,
            title: 'Bandingkan kedua hasilnya',
            explanation: 'Keduanya menghasilkan bilangan 675, jadi nilainya dan nama bilangannya tetap sama!',
            focusPlace: 'all',
          },
        ],
        successExplanation:
          'Luar biasa! Karena 300 + 300 = 600, maka 300 + 300 + 70 + 5 bernilai sama dengan 600 + 70 + 5 yaitu 675.',
      };
    }

    if (seed % 2 === 0) {
      return {
        id: `q-${lessonId}-${difficulty}-${seed}`,
        lessonId,
        difficulty,
        kind: 'expanded-form-choice',
        prompt: `Manakah bentuk panjang yang tepat untuk bilangan ${info.formattedNumber}?`,
        contextNote: `Bentuk tulisan: "${terbilangKapital(target)}"`,
        targetNumber: target,
        options: generateExpandedDistractors(target, seed + 19),
        correctAnswer: info.expandedForm,
        hints: buildStepHints(target, 'expanded'),
        successExplanation: `Mantap! Bentuk panjang dari ${info.formattedNumber} adalah ${info.expandedForm}.`,
      };
    }

    return {
      id: `q-${lessonId}-${difficulty}-${seed}`,
      lessonId,
      difficulty,
      kind: 'expanded-form-build',
      prompt: `Bilangan berapakah yang terbentuk dari bentuk panjang ${info.expandedForm}?`,
      contextNote: 'Gabungkan nilai Ratusan, Puluhan, dan Satuan menjadi bentuk pendek.',
      targetNumber: target,
      options: generateNumberChoiceDistractors(target, seed + 23),
      correctAnswer: info.formattedNumber,
      acceptedAnswers: [String(target), info.formattedNumber],
      hints: buildStepHints(target, 'expanded'),
      successExplanation: `Benar! ${info.expandedForm} membentuk bilangan ${info.formattedNumber} (${info.wordForm}).`,
    };
  }

  if (lessonId === 'nilai-tempat-angka') {
    // Refleksi Aktivitas Mandiri 1.2 (Hal. 17) pada level tantangan
    if (target === 1000 || (difficulty === 3 && seed % 4 === 0)) {
      return {
        id: `q-${lessonId}-${difficulty}-${seed}`,
        lessonId,
        difficulty,
        kind: 'critical-thinking',
        prompt:
          'Jika satu angka 0 pada bilangan 1.000 dihilangkan, bilangan apa yang terbentuk dan apa nilai tempat angka 1 sekarang?',
        contextNote: 'Refleksi Mandiri 1.2 (Hal. 17 — Uang Pecahan Rp1.000)',
        targetNumber: 1000,
        placeValueVisual: { number: 1000, highlightDigit: 1 },
        options: [
          'Terbentuk 100, angka 1 berubah menjadi Ratusan',
          'Tetap 1.000, angka 1 tetap Ribuan',
          'Terbentuk 10, angka 1 berubah menjadi Satuan',
          'Terbentuk 100, angka 1 berubah menjadi Puluhan',
        ],
        correctAnswer: 'Terbentuk 100, angka 1 berubah menjadi Ratusan',
        hints: [
          {
            stepNumber: 1,
            title: 'Hapus satu angka 0 dari 1.000',
            explanation: 'Bilangan 1.000 memiliki tiga angka 0. Jika satu angka 0 dihapus, tersisa angka 1 diikuti dua angka 0 yaitu 100.',
            focusPlace: 'ribuan',
          },
          {
            stepNumber: 2,
            title: 'Hitung banyaknya angka pada 100',
            explanation: 'Bilangan 100 terdiri atas 3 angka (Ratusan, Puluhan, Satuan).',
            focusPlace: 'ratusan',
          },
          {
            stepNumber: 3,
            title: 'Tentukan nilai tempat baru angka 1',
            explanation: 'Angka 1 sekarang berada di posisi paling kiri dari 3 angka, sehingga nilai tempatnya berubah dari Ribuan menjadi Ratusan.',
            focusPlace: 'ratusan',
          },
        ],
        successExplanation:
          'Hebat! Menghilangkan satu angka 0 dari 1.000 membentuk bilangan 100, dan angka 1 bergeser menjadi Ratusan.',
      };
    }

    // Asesmen 1.2 / Nilai tempat angka 0 atau posisi digit
    if (seed % 2 === 0 || info.puluhan === 0) {
      const placeTarget: 'ratusan' | 'puluhan' | 'satuan' =
        info.puluhan === 0 ? 'puluhan' : (['ratusan', 'puluhan', 'satuan'][seed % 3] as 'ratusan' | 'puluhan' | 'satuan');
      const digit =
        placeTarget === 'ratusan' ? info.ratusan : placeTarget === 'puluhan' ? info.puluhan : info.satuan;
      const answerLabel =
        placeTarget === 'ratusan' ? 'Ratusan' : placeTarget === 'puluhan' ? 'Puluhan' : 'Satuan';

      return {
        id: `q-${lessonId}-${difficulty}-${seed}`,
        lessonId,
        difficulty,
        kind: 'place-value-spot',
        prompt: `Pada bilangan ${info.formattedNumber}, angka ${digit} menempati nilai tempat apa?`,
        contextNote:
          target === 105
            ? 'Cerita Mendaki Bukit (Asesmen 1.2 Hal. 19): Kelompok 2 menempuh waktu 105 menit.'
            : 'Perhatikan urutan kotak nilai tempat dari kiri ke kanan.',
        targetNumber: target,
        placeValueVisual: { number: target, highlightDigit: digit },
        options: ['Ribuan', 'Ratusan', 'Puluhan', 'Satuan'],
        correctAnswer: answerLabel,
        hints: [
          {
            stepNumber: 1,
            title: 'Pecah 3 angka dari kiri ke kanan',
            explanation: `Bilangan ${info.formattedNumber} tersusun dari angka ${info.ratusan} (kiri), ${info.puluhan} (tengah), dan ${info.satuan} (kanan).`,
            focusPlace: 'all',
          },
          {
            stepNumber: 2,
            title: 'Ingat nama posisi kotak',
            explanation: 'Paling kiri = Ratusan, tengah = Puluhan, dan paling kanan = Satuan.',
            focusPlace: placeTarget,
          },
          {
            stepNumber: 3,
            title: 'Cocokkan posisi angka yang ditanyakan',
            explanation: `Angka ${digit} berada di posisi ${placeTarget === 'ratusan' ? 'paling kiri' : placeTarget === 'puluhan' ? 'tengah' : 'paling kanan'}, yaitu ${answerLabel}.`,
            focusPlace: placeTarget,
          },
        ],
        successExplanation: `Tepat! Pada bilangan ${info.formattedNumber}, angka ${digit} menempati nilai tempat ${answerLabel}.`,
      };
    }

    // Menentukan NILAI ANGKA (misal: pada 265, angka 6 bernilai 60)
    const askPlace: 'ratusan' | 'puluhan' | 'satuan' = seed % 3 === 1 ? 'ratusan' : 'puluhan';
    const askDigit = askPlace === 'ratusan' ? info.ratusan : info.puluhan;
    const correctVal = askPlace === 'ratusan' ? info.ratusanValue : info.puluhanValue;
    const placeName = askPlace === 'ratusan' ? 'ratusan' : 'puluhan';
    const rawDistractors = new Set<string>([
      formatLambangBilangan(correctVal),
      String(askDigit),
      formatLambangBilangan(askPlace === 'ratusan' ? askDigit * 10 : askDigit * 100),
      formatLambangBilangan(askPlace === 'ratusan' ? info.puluhanValue : info.ratusanValue),
    ]);
    const extraFallback = [10, 20, 50, 200, 600];
    for (const v of extraFallback) {
      if (rawDistractors.size >= 4) break;
      rawDistractors.add(formatLambangBilangan(v));
    }

    return {
      id: `q-${lessonId}-${difficulty}-${seed}`,
      lessonId,
      difficulty,
      kind: 'place-value-digit',
      prompt: `Pada bilangan ${info.formattedNumber}, angka ${askDigit} di tempat ${placeName} bernilai berapa?`,
      contextNote:
        target === 265
          ? 'Tabel 1.3 (Hal. 16): Jarak rumah Fatma ke sekolah adalah 265 langkah.'
          : 'Ingat perbedaan nilai tempat (posisinya) dan nilai angka (besar nilainya).',
      targetNumber: target,
      placeValueVisual: { number: target, highlightDigit: askDigit },
      options: deterministicShuffle(Array.from(rawDistractors).slice(0, 4), seed + 31),
      correctAnswer: formatLambangBilangan(correctVal),
      hints: [
        {
          stepNumber: 1,
          title: `Temukan posisi angka ${askDigit}`,
          explanation: `Pada ${info.formattedNumber}, angka ${askDigit} menempati nilai tempat ${placeName}.`,
          focusPlace: askPlace,
        },
        {
          stepNumber: 2,
          title: `Hitung besar nilai ${placeName}`,
          explanation:
            askPlace === 'ratusan'
              ? `${askDigit} ratusan berarti ${askDigit} × 100.`
              : `${askDigit} puluhan berarti ${askDigit} × 10.`,
          focusPlace: askPlace,
        },
        {
          stepNumber: 3,
          title: 'Tentukan nilai angkanya',
          explanation: `Jadi angka ${askDigit} pada tempat ${placeName} bernilai ${formatLambangBilangan(correctVal)}.`,
          focusPlace: askPlace,
        },
      ],
      successExplanation: `Benar sekali! Angka ${askDigit} di tempat ${placeName} pada ${info.formattedNumber} bernilai ${formatLambangBilangan(correctVal)}.`,
    };
  }

  if (lessonId === 'membandingkan-bilangan') {
    const comparePairsByDiff: Record<
      DifficultyLevel,
      Array<{ left: number; right: number; leftLabel?: string; rightLabel?: string; story?: string }>
    > = {
      1: [
        { left: 175, right: 112, leftLabel: 'Tomat', rightLabel: 'Wortel', story: 'Gambar 1.3 (Hal. 21): Kardus Tomat dan Wortel' },
        { left: 297, right: 221, story: 'Latihan 1.4 (Hal. 23)' },
        { left: 683, right: 784, story: 'Latihan 1.4 (Hal. 23)' },
        { left: 763, right: 763, story: 'Latihan 1.4 (Hal. 23)' },
        { left: 876, right: 902, story: 'Latihan 1.4 (Hal. 23)' },
        { left: 442, right: 442, story: 'Latihan 1.4 (Hal. 23)' },
      ],
      2: [
        { left: 244, right: 241, story: 'Contoh Soal 1.1 (Hal. 22)' },
        { left: 245, right: 249, story: 'Contoh Soal 1.1 (Hal. 22)' },
        { left: 243, right: 243, story: 'Contoh Soal 1.1 (Hal. 22)' },
        { left: 247, right: 248, story: 'Contoh Soal 1.1 (Hal. 22)' },
        { left: 249, right: 246, story: 'Contoh Soal 1.1 (Hal. 22)' },
        { left: 672, right: 789, story: 'Latihan 1.4 (Hal. 23)' },
      ],
      3: [
        { left: 309, right: 390 },
        { left: 707, right: 770 },
        { left: 507, right: 507 },
        { left: 801, right: 799 },
        { left: 995, right: 1000 },
        { left: 109, right: 190 },
      ],
    };

    // Soal cerita dari Hal. 21 & Hal. 23
    if (seed % 4 === 3) {
      const stories = [
        {
          prompt: 'Anto memiliki 243 kelereng dan Amir memiliki 233 kelereng. Kelereng siapa yang paling banyak?',
          contextNote: 'Soal Cerita Latihan 1.4 No. 2 (Hal. 23)',
          targetNumber: 243,
          left: 243,
          right: 233,
          leftLabel: 'Anto',
          rightLabel: 'Amir',
          options: [
            'Anto (karena 243 > 233)',
            'Amir (karena 233 > 243)',
            'Sama banyak (243 = 233)',
            'Tidak bisa dibandingkan',
          ],
          correctAnswer: 'Anto (karena 243 > 233)',
          hints: [
            { stepNumber: 1, title: 'Bandingkan angka Ratusan', explanation: 'Ratusan Anto (243) adalah 2 dan ratusan Amir (233) juga 2 (sama).', focusPlace: 'ratusan' as const },
            { stepNumber: 2, title: 'Bandingkan angka Puluhan', explanation: 'Puluhan Anto adalah 4 sedangkan puluhan Amir adalah 3. Karena 4 > 3, maka 243 > 233.', focusPlace: 'puluhan' as const },
            { stepNumber: 3, title: 'Simpulkan siapa yang terbanyak', explanation: 'Jadi kelereng Anto paling banyak (243 > 233).', focusPlace: 'all' as const },
          ],
          successExplanation: 'Tepat! Ratusannya sama (2), tetapi puluhan 4 lebih besar dari 3, sehingga Anto paling banyak (243 > 233).',
        },
        {
          prompt: 'Jarak rumah Fatma ke sekolah 265 langkah, sedangkan rumah Kevin 465 langkah. Rumah siapa yang paling dekat?',
          contextNote: 'Soal Cerita Latihan 1.4 No. 3 (Hal. 23)',
          targetNumber: 265,
          left: 265,
          right: 465,
          leftLabel: 'Rumah Fatma',
          rightLabel: 'Rumah Kevin',
          options: [
            'Rumah Fatma (karena 265 < 465)',
            'Rumah Kevin (karena 465 < 265)',
            'Sama dekat (265 = 465)',
            'Rumah Kevin (karena ratusan 4 lebih kecil)',
          ],
          correctAnswer: 'Rumah Fatma (karena 265 < 465)',
          hints: [
            { stepNumber: 1, title: 'Pahami arti "paling dekat"', explanation: 'Jarak yang paling dekat berarti jumlah langkahnya paling sedikit (lebih kecil).', focusPlace: 'all' as const },
            { stepNumber: 2, title: 'Bandingkan angka Ratusan', explanation: 'Ratusan rumah Fatma adalah 2 (200), sedangkan Kevin adalah 4 (400). Karena 2 < 4, maka 265 < 465.', focusPlace: 'ratusan' as const },
            { stepNumber: 3, title: 'Pilih yang paling kecil', explanation: 'Jadi rumah Fatma paling dekat dengan sekolah (265 langkah).', focusPlace: 'all' as const },
          ],
          successExplanation: 'Hebat! Karena 2 ratusan lebih kecil dari 4 ratusan (265 < 465), rumah Fatma paling dekat ke sekolah.',
        },
      ];
      const chosen = seededPick(stories, seed);
      return {
        id: `q-${lessonId}-${difficulty}-${seed}`,
        lessonId,
        difficulty,
        kind: 'compare-story',
        prompt: chosen.prompt,
        contextNote: chosen.contextNote,
        targetNumber: chosen.targetNumber,
        compareVisual: {
          left: chosen.left,
          right: chosen.right,
          leftLabel: chosen.leftLabel,
          rightLabel: chosen.rightLabel,
        },
        options: chosen.options,
        correctAnswer: chosen.correctAnswer,
        hints: chosen.hints,
        successExplanation: chosen.successExplanation,
      };
    }

    const pairPool = comparePairsByDiff[difficulty];
    const filteredPairs = pairPool.filter((p) => !excludeNumbers.includes(p.left));
    const pair = seededPick(filteredPairs.length > 0 ? filteredPairs : pairPool, seed);
    const symbol = pair.left > pair.right ? '>' : pair.left < pair.right ? '<' : '=';
    const leftInfo = uraiNilaiTempat(pair.left);
    const rightInfo = uraiNilaiTempat(pair.right);

    let step2Text = `Angka ratusannya sama (${leftInfo.ratusan} = ${rightInfo.ratusan}), jadi cek puluhan: ${leftInfo.puluhan} ${
      leftInfo.puluhan > rightInfo.puluhan ? '>' : leftInfo.puluhan < rightInfo.puluhan ? '<' : '='
    } ${rightInfo.puluhan}.`;
    if (leftInfo.ratusan !== rightInfo.ratusan) {
      step2Text = `Karena angka ratusannya sudah berbeda (${leftInfo.ratusan} ${
        leftInfo.ratusan > rightInfo.ratusan ? '>' : '<'
      } ${rightInfo.ratusan}), langsung terlihat mana yang lebih besar!`;
    }

    const step3Text =
      symbol === '='
        ? `Ratusan, puluhan, dan satuannya sama persis, maka ${leftInfo.formattedNumber} = ${rightInfo.formattedNumber}.`
        : leftInfo.ratusan === rightInfo.ratusan && leftInfo.puluhan === rightInfo.puluhan
          ? `Karena ratusan dan puluhan sama, bandingkan satuannya (${leftInfo.satuan} ${symbol} ${rightInfo.satuan}). Jadi ${leftInfo.formattedNumber} ${symbol} ${rightInfo.formattedNumber}.`
          : `Kesimpulannya: ${leftInfo.formattedNumber} ${symbol} ${rightInfo.formattedNumber}.`;

    return {
      id: `q-${lessonId}-${difficulty}-${seed}`,
      lessonId,
      difficulty,
      kind: 'compare-symbol',
      prompt: `Bandingkan kedua bilangan berikut: ${leftInfo.formattedNumber} ... ${rightInfo.formattedNumber}`,
      contextNote: pair.story ?? 'Pilih tanda perbandingan yang tepat (<, >, atau =).',
      targetNumber: pair.left,
      compareVisual: {
        left: pair.left,
        right: pair.right,
        leftLabel: pair.leftLabel,
        rightLabel: pair.rightLabel,
      },
      options: ['>', '<', '='],
      correctAnswer: symbol,
      hints: [
        {
          stepNumber: 1,
          title: 'Bandingkan angka paling kiri (Ratusan/Ribuan)',
          explanation: `${leftInfo.formattedNumber} memiliki ${pair.left === 1000 ? '1 ribuan' : `${leftInfo.ratusan} ratusan`}, sedangkan ${rightInfo.formattedNumber} memiliki ${pair.right === 1000 ? '1 ribuan' : `${rightInfo.ratusan} ratusan`}.`,
          focusPlace: 'ratusan',
        },
        {
          stepNumber: 2,
          title: 'Periksa Puluhan jika Ratusan sama',
          explanation: step2Text,
          focusPlace: 'puluhan',
        },
        {
          stepNumber: 3,
          title: 'Pasang tanda perbandingan yang tepat',
          explanation: step3Text,
          focusPlace: 'satuan',
        },
      ],
      successExplanation: `Cermat! ${leftInfo.formattedNumber} ${symbol} ${rightInfo.formattedNumber}.`,
    };
  }

  if (lessonId === 'mengurutkan-bilangan') {
    const orderSetsByDiff: Record<
      DifficultyLevel,
      Array<{
        numbers: number[];
        direction: 'asc' | 'desc';
        context: string;
        labels?: Record<number, string>;
      }>
    > = {
      1: [
        {
          numbers: [125, 105, 113],
          direction: 'asc',
          context: 'Aktivitas Kelompok 1.3 (Hal. 23): Urutkan isi botol dari yang paling sedikit!',
          labels: { 125: 'Kacang', 105: 'Kerikil', 113: 'Kelereng' },
        },
        {
          numbers: [125, 105, 113],
          direction: 'desc',
          context: 'Aktivitas Kelompok 1.3 (Hal. 23): Urutkan isi botol dari yang paling banyak!',
          labels: { 125: 'Kacang', 105: 'Kerikil', 113: 'Kelereng' },
        },
        {
          numbers: [358, 125, 249],
          direction: 'asc',
          context: 'Rak buku perpustakaan Dayu (Hal. 4): Urutkan dari yang paling sedikit!',
        },
        {
          numbers: [250, 431, 170],
          direction: 'desc',
          context: 'Kandang bebek Kakek Amir (Hal. 9): Urutkan dari yang paling banyak!',
        },
      ],
      2: [
        {
          numbers: [120, 105, 140, 136],
          direction: 'asc',
          context: 'Waktu mendaki bukit (Asesmen 1.2 Hal. 19): Urutkan dari waktu tercepat (paling sedikit)!',
        },
        {
          numbers: [249, 241, 245, 243],
          direction: 'asc',
          context: 'Bilangan Contoh Soal 1.1 (Hal. 22): Urutkan dari yang paling kecil!',
        },
        {
          numbers: [325, 170, 431, 250],
          direction: 'desc',
          context: 'Kandang bebek Kakek Amir (Hal. 9): Urutkan dari yang paling banyak!',
        },
        {
          numbers: [470, 249, 358, 125],
          direction: 'desc',
          context: 'Rak buku perpustakaan Dayu (Hal. 4): Urutkan dari yang paling banyak!',
        },
      ],
      3: [
        {
          numbers: [707, 770, 701, 710],
          direction: 'asc',
          context: 'Tantangan angka nol! Urutkan dari yang paling kecil ke paling besar.',
        },
        {
          numbers: [309, 390, 300, 399],
          direction: 'desc',
          context: 'Tantangan angka nol! Urutkan dari yang paling besar ke paling kecil.',
        },
        {
          numbers: [909, 990, 1000, 899],
          direction: 'asc',
          context: 'Tantangan hingga 1.000! Urutkan dari yang paling kecil.',
        },
        {
          numbers: [507, 570, 517, 571],
          direction: 'desc',
          context: 'Tantangan posisi angka! Urutkan dari yang paling besar.',
        },
      ],
    };

    const orderPool = orderSetsByDiff[difficulty];
    const filteredOrder = orderPool.filter((o) => !excludeNumbers.includes(o.numbers[0]));
    const chosenOrder = seededPick(filteredOrder.length > 0 ? filteredOrder : orderPool, seed);
    const sortedNumbers = [...chosenOrder.numbers].sort((a, b) =>
      chosenOrder.direction === 'asc' ? a - b : b - a,
    );
    const formattedSorted = sortedNumbers.map((n) => formatLambangBilangan(n)).join(', ');
    const directionLabel =
      chosenOrder.direction === 'asc'
        ? 'paling sedikit (terkecil) ke paling banyak (terbesar)'
        : 'paling banyak (terbesar) ke paling sedikit (terkecil)';

    const firstInfo = uraiNilaiTempat(sortedNumbers[0]);
    const lastInfo = uraiNilaiTempat(sortedNumbers[sortedNumbers.length - 1]);

    return {
      id: `q-${lessonId}-${difficulty}-${seed}`,
      lessonId,
      difficulty,
      kind: 'order-sequence',
      prompt: `Urutkan bilangan berikut dari yang ${directionLabel}!`,
      contextNote: chosenOrder.context,
      targetNumber: chosenOrder.numbers[0],
      orderVisual: {
        numbers: deterministicShuffle(chosenOrder.numbers, seed + 5),
        direction: chosenOrder.direction,
        labels: chosenOrder.labels,
      },
      correctAnswer: formattedSorted,
      acceptedAnswers: [
        formattedSorted,
        sortedNumbers.map((n) => String(n)).join(', '),
        sortedNumbers.map((n) => String(n)).join(','),
      ],
      hints: [
        {
          stepNumber: 1,
          title: 'Bandingkan angka Ratusan setiap bilangan',
          explanation: `Perhatikan angka paling kiri dari ${chosenOrder.numbers.map((n) => formatLambangBilangan(n)).join(', ')}. Cari nilai yang ${chosenOrder.direction === 'asc' ? 'paling kecil' : 'paling besar'} untuk diletakkan paling awal.`,
          focusPlace: 'ratusan',
        },
        {
          stepNumber: 2,
          title: 'Bandingkan Puluhan dan Satuan jika Ratusan sama',
          explanation: `Jika ratusan sama, lihat angka puluhan lalu satuannya. Bilangan pertama harus ${firstInfo.formattedNumber} dan yang paling akhir ${lastInfo.formattedNumber}.`,
          focusPlace: 'puluhan',
        },
        {
          stepNumber: 3,
          title: 'Susun urutan lengkapnya',
          explanation: `Ketuk kartu angka secara berurutan: ${formattedSorted}.`,
          focusPlace: 'all',
        },
      ],
      successExplanation: `Luar biasa! Urutan yang tepat dari ${directionLabel} adalah ${formattedSorted}.`,
    };
  }

  if (lessonId === 'penjumlahan-tanpa-menyimpan') {
    const pairsByDiff: Record<
      DifficultyLevel,
      Array<{ a: number; b: number; story: string; mode: 'susun-panjang' | 'susun-pendek' }>
    > = {
      1: [
        { a: 24, b: 13, story: 'Latihan 1.8 No. 1a (Hal. 40): Cara bersusun panjang.', mode: 'susun-panjang' },
        { a: 31, b: 21, story: 'Latihan 1.8 No. 1b (Hal. 40): Cara bersusun panjang.', mode: 'susun-panjang' },
        { a: 35, b: 14, story: 'Latihan 1.8 No. 1c (Hal. 40): Cara bersusun panjang.', mode: 'susun-panjang' },
        { a: 36, b: 12, story: 'Latihan 1.8 No. 1d (Hal. 40): Cara bersusun panjang.', mode: 'susun-panjang' },
        { a: 22, b: 15, story: 'Latihan 1.8 No. 2a (Hal. 40): Cara bersusun pendek.', mode: 'susun-pendek' },
        { a: 14, b: 32, story: 'Latihan 1.8 No. 2b (Hal. 40): Cara bersusun pendek.', mode: 'susun-pendek' },
      ],
      2: [
        { a: 55, b: 24, story: 'Latihan 1.8 No. 2c (Hal. 40): Cara bersusun pendek.', mode: 'susun-pendek' },
        { a: 78, b: 11, story: 'Latihan 1.8 No. 2d (Hal. 40): Cara bersusun pendek.', mode: 'susun-pendek' },
        { a: 45, b: 44, story: 'Latihan 1.8 No. 3 (Hal. 40): Gambar karakter Fatma (45) dan Maria (44).', mode: 'susun-pendek' },
        { a: 45, b: 32, story: 'Asesmen 1.5 (Hal. 48–49): Telur Pak Rudi hari Senin (45) dan Rabu (32).', mode: 'susun-panjang' },
        { a: 44, b: 32, story: 'Asesmen 1.5 (Hal. 48–49): Telur Pak Rudi hari Selasa (44) dan Rabu (32).', mode: 'susun-pendek' },
        { a: 32, b: 34, story: 'Asesmen 1.5 (Hal. 48–49): Telur Pak Rudi hari Rabu (32) dan Jumat (34).', mode: 'susun-pendek' },
      ],
      3: [
        { a: 124, b: 235, story: 'Tantangan 3 angka tanpa menyimpan!', mode: 'susun-panjang' },
        { a: 312, b: 146, story: 'Tantangan 3 angka tanpa menyimpan!', mode: 'susun-pendek' },
        { a: 425, b: 251, story: 'Tantangan 3 angka tanpa menyimpan!', mode: 'susun-pendek' },
        { a: 530, b: 148, story: 'Tantangan 3 angka dengan angka nol di satuan!', mode: 'susun-panjang' },
      ],
    };

    const poolAdd = pairsByDiff[difficulty];
    const filtered = poolAdd.filter((p) => !excludeNumbers.includes(p.a + p.b));
    const pair = seededPick(filtered.length > 0 ? filtered : poolAdd, seed);
    const sum = pair.a + pair.b;
    const aInfo = uraiNilaiTempat(pair.a);
    const bInfo = uraiNilaiTempat(pair.b);
    const sumInfo = uraiNilaiTempat(sum);
    const useInput = seed % 2 === 1;

    const unitSum = aInfo.satuan + bInfo.satuan;
    const tensSum = aInfo.puluhan + bInfo.puluhan;
    const hundredsSum = aInfo.ratusan + bInfo.ratusan;

    const hints: StepHint[] =
      pair.a >= 100
        ? [
            {
              stepNumber: 1,
              title: 'Jumlahkan kolom Satuan (kanan)',
              explanation: `${aInfo.satuan} + ${bInfo.satuan} = ${unitSum} satuan.`,
              focusPlace: 'satuan',
            },
            {
              stepNumber: 2,
              title: 'Jumlahkan kolom Puluhan (tengah)',
              explanation: `${aInfo.puluhan} + ${bInfo.puluhan} = ${tensSum} puluhan (${tensSum * 10}).`,
              focusPlace: 'puluhan',
            },
            {
              stepNumber: 3,
              title: 'Jumlahkan Ratusan & gabungkan',
              explanation: `${aInfo.ratusan} + ${bInfo.ratusan} = ${hundredsSum} ratusan (${hundredsSum * 100}). Jadi ${pair.a} + ${pair.b} = ${sumInfo.formattedNumber}.`,
              focusPlace: 'ratusan',
            },
          ]
        : [
            {
              stepNumber: 1,
              title: 'Jumlahkan Satuan (kolom kanan)',
              explanation: `${aInfo.satuan} + ${bInfo.satuan} = ${unitSum} (kurang dari 10, jadi tidak perlu menyimpan).`,
              focusPlace: 'satuan',
            },
            {
              stepNumber: 2,
              title: 'Jumlahkan Puluhan (kolom kiri)',
              explanation: `${aInfo.puluhanValue} + ${bInfo.puluhanValue} = ${tensSum * 10} (atau ${aInfo.puluhan} + ${bInfo.puluhan} = ${tensSum} puluhan).`,
              focusPlace: 'puluhan',
            },
            {
              stepNumber: 3,
              title: 'Gabungkan Puluhan dan Satuan',
              explanation: `${tensSum * 10} + ${unitSum} = ${sumInfo.formattedNumber}.`,
              focusPlace: 'all',
            },
          ];

    const distractorCandidates = new Set<string>([
      sumInfo.formattedNumber,
      formatLambangBilangan(sum + 10),
      formatLambangBilangan(Math.max(10, sum - 10)),
      formatLambangBilangan(sum + 1),
      formatLambangBilangan(Math.max(10, sum - 2)),
    ]);

    return {
      id: `q-${lessonId}-${difficulty}-${seed}`,
      lessonId,
      difficulty,
      kind: useInput ? 'addition-input' : 'addition-compute',
      prompt: `Hitunglah hasil penjumlahan ${formatLambangBilangan(pair.a)} + ${formatLambangBilangan(pair.b)}!`,
      contextNote: pair.story,
      targetNumber: sum,
      additionVisual: {
        a: pair.a,
        b: pair.b,
        mode: pair.mode,
        showCarryHint: false,
      },
      options: useInput ? undefined : deterministicShuffle(Array.from(distractorCandidates).slice(0, 4), seed + 17),
      correctAnswer: sumInfo.formattedNumber,
      acceptedAnswers: [String(sum), sumInfo.formattedNumber],
      hints,
      successExplanation: `Tepat! ${formatLambangBilangan(pair.a)} + ${formatLambangBilangan(pair.b)} = ${sumInfo.formattedNumber}.`,
    };
  }

  if (lessonId === 'penjumlahan-menyimpan') {
    const carryPairsByDiff: Record<
      DifficultyLevel,
      Array<{ a: number; b: number; story: string; mode: 'susun-panjang' | 'susun-pendek' }>
    > = {
      1: [
        { a: 34, b: 18, story: 'Gambar 1.7 & Tabel 1.6 (Hal. 40–42): 34 anak di taman lalu datang 18 anak.', mode: 'susun-panjang' },
        { a: 37, b: 15, story: 'Contoh Soal 1.6a (Hal. 43): Penjumlahan dengan menyimpan.', mode: 'susun-pendek' },
        { a: 42, b: 19, story: 'Contoh Soal 1.6b (Hal. 43): Penjumlahan dengan menyimpan.', mode: 'susun-pendek' },
        { a: 29, b: 15, story: 'Aktivitas Mandiri 1.3 (Hal. 44): Kelereng Amir 29 ditambah 15 dari ibu.', mode: 'susun-pendek' },
        { a: 23, b: 28, story: 'Latihan 1.9 No. 1a (Hal. 44): Cara bersusun panjang.', mode: 'susun-panjang' },
      ],
      2: [
        { a: 67, b: 27, story: 'Latihan 1.9 No. 1b (Hal. 44): Cara bersusun panjang.', mode: 'susun-panjang' },
        { a: 78, b: 13, story: 'Latihan 1.9 No. 1c (Hal. 44): Cara bersusun panjang.', mode: 'susun-panjang' },
        { a: 35, b: 47, story: 'Latihan 1.9 No. 1d (Hal. 44): Cara bersusun panjang.', mode: 'susun-panjang' },
        { a: 57, b: 38, story: 'Latihan 1.9 No. 2b (Hal. 44): Cara bersusun pendek.', mode: 'susun-pendek' },
        { a: 66, b: 26, story: 'Latihan 1.9 No. 2c (Hal. 44): Cara bersusun pendek.', mode: 'susun-pendek' },
        { a: 34, b: 29, story: 'Latihan 1.9 No. 4 (Hal. 45): Fatma membawa 34 donat cokelat dan 29 keju.', mode: 'susun-pendek' },
        { a: 24, b: 37, story: 'Latihan 1.9 No. 5 (Hal. 45): Anto memberi 24 bingkisan alat tulis dan 37 ibadah.', mode: 'susun-pendek' },
        { a: 44, b: 39, story: 'Asesmen 1.5 No. 2 (Hal. 49): Telur Pak Rudi hari Selasa (44) dan Kamis (39).', mode: 'susun-pendek' },
      ],
      3: [
        { a: 28, b: 79, story: 'Latihan 1.9 No. 2a (Hal. 44): Hasil melebihi 100 dengan menyimpan!', mode: 'susun-pendek' },
        { a: 71, b: 29, story: 'Latihan 1.9 No. 2d (Hal. 44): Satuan menjadi 10 dan puluhan menjadi 100!', mode: 'susun-pendek' },
        { a: 148, b: 235, story: 'Tantangan 3 angka dengan menyimpan 1 puluhan!', mode: 'susun-pendek' },
        { a: 267, b: 128, story: 'Tantangan 3 angka dengan menyimpan 1 puluhan!', mode: 'susun-panjang' },
      ],
    };

    const poolCarry = carryPairsByDiff[difficulty];
    const filtered = poolCarry.filter((p) => !excludeNumbers.includes(p.a + p.b));
    const pair = seededPick(filtered.length > 0 ? filtered : poolCarry, seed);
    const sum = pair.a + pair.b;
    const aInfo = uraiNilaiTempat(pair.a);
    const bInfo = uraiNilaiTempat(pair.b);
    const sumInfo = uraiNilaiTempat(sum);
    const unitSum = aInfo.satuan + bInfo.satuan;
    const unitRemainder = unitSum % 10;
    const useInput = seed % 2 === 1;

    const hints: StepHint[] = [
      {
        stepNumber: 1,
        title: 'Jumlahkan Satuan dulu',
        explanation: `${aInfo.satuan} + ${bInfo.satuan} = ${unitSum}. Karena ${unitSum} ≥ 10, uraikan menjadi 10 + ${unitRemainder}.`,
        focusPlace: 'satuan',
      },
      {
        stepNumber: 2,
        title: 'Tulis satuan & simpan 1 puluhan',
        explanation: `Tulis angka ${unitRemainder} di bawah kolom satuan, lalu simpan 1 puluhan di atas kolom puluhan.`,
        focusPlace: 'puluhan',
      },
      {
        stepNumber: 3,
        title: 'Jumlahkan Puluhan beserta simpanannya',
        explanation:
          pair.a >= 100
            ? `Puluhan: 1 + ${aInfo.puluhan} + ${bInfo.puluhan} = ${1 + aInfo.puluhan + bInfo.puluhan}, ratusan: ${aInfo.ratusan + bInfo.ratusan}. Hasilnya ${sumInfo.formattedNumber}.`
            : `Puluhan: 1 (simpanan) + ${aInfo.puluhan} + ${bInfo.puluhan} = ${1 + aInfo.puluhan + bInfo.puluhan} puluhan. Jadi hasilnya ${sumInfo.formattedNumber}.`,
        focusPlace: 'all',
      },
    ];

    // Jebakan klasik lupa menyimpan 1 puluhan (misal 34+18 = 42) atau salah tulis 412
    const forgotCarry = Math.max(10, sum - 10);
    const rawDigitTrap = (aInfo.puluhan + bInfo.puluhan) * 100 + unitSum;
    const distractorCandidates = new Set<string>([
      sumInfo.formattedNumber,
      formatLambangBilangan(forgotCarry),
      formatLambangBilangan(sum + 10),
      formatLambangBilangan(rawDigitTrap <= 1000 ? rawDigitTrap : sum + 2),
    ]);
    const extraFallback = [sum + 1, sum - 1, sum + 11];
    for (const v of extraFallback) {
      if (distractorCandidates.size >= 4) break;
      if (v > 0) distractorCandidates.add(formatLambangBilangan(v));
    }

    return {
      id: `q-${lessonId}-${difficulty}-${seed}`,
      lessonId,
      difficulty,
      kind: useInput ? 'addition-input' : 'addition-compute',
      prompt: `Hitunglah ${formatLambangBilangan(pair.a)} + ${formatLambangBilangan(pair.b)} dengan teknik menyimpan!`,
      contextNote: pair.story,
      targetNumber: sum,
      additionVisual: {
        a: pair.a,
        b: pair.b,
        mode: pair.mode,
        showCarryHint: true,
      },
      options: useInput ? undefined : deterministicShuffle(Array.from(distractorCandidates).slice(0, 4), seed + 23),
      correctAnswer: sumInfo.formattedNumber,
      acceptedAnswers: [String(sum), sumInfo.formattedNumber],
      hints,
      successExplanation: `Hebat! ${aInfo.satuan} + ${bInfo.satuan} = ${unitSum} (simpan 1 puluhan), sehingga ${formatLambangBilangan(pair.a)} + ${formatLambangBilangan(pair.b)} = ${sumInfo.formattedNumber}.`,
    };
  }

  // Lesson 10: sifat-penjumlahan (Hal. 45 - 49)
  const propQuestionsByDiff: Record<
    DifficultyLevel,
    Array<{
      prompt: string;
      context: string;
      targetNumber: number;
      visual: { a: number; b: number; c?: number; propertyLabel: string };
      options: string[];
      correctAnswer: string;
      hints: StepHint[];
      successExplanation: string;
    }>
  > = {
    1: [
      {
        prompt: 'Sifat apakah yang ditunjukkan oleh 7 + 2 = 2 + 7 = 9?',
        context: 'Materi Hal. 46: Sifat-Sifat Operasi Hitung Penjumlahan',
        targetNumber: 9,
        visual: { a: 7, b: 2, propertyLabel: '7 + 2 = 2 + 7' },
        options: [
          'Sifat Pertukaran (Komutatif)',
          'Sifat Pengelompokkan (Asosiatif)',
          'Sifat Identitas (Unsur Nol)',
          'Sifat Menyimpan Puluhan',
        ],
        correctAnswer: 'Sifat Pertukaran (Komutatif)',
        hints: [
          { stepNumber: 1, title: 'Amati perubahan posisi angka', explanation: 'Angka 7 dan 2 hanya bertukar tempat dari kiri ke kanan.', focusPlace: 'all' },
          { stepNumber: 2, title: 'Cek hasil akhirnya', explanation: '7 + 2 = 9 dan 2 + 7 juga = 9 (hasil tidak berubah).', focusPlace: 'all' },
          { stepNumber: 3, title: 'Ingat istilah sifatnya', explanation: 'Menukar urutan bilangan pada penjumlahan disebut Sifat Pertukaran (Komutatif).', focusPlace: 'all' },
        ],
        successExplanation: 'Benar! Menukar urutan bilangan tanpa mengubah hasil disebut Sifat Pertukaran (Komutatif).',
      },
      {
        prompt: 'Berdasarkan sifat komutatif, lengkapilah titik-titik berikut: 45 + 34 = ... + 45',
        context: 'Asesmen 1.5 No. 4 (Hal. 49): Telur Pak Rudi Senin (45) dan Jumat (34)',
        targetNumber: 79,
        visual: { a: 45, b: 34, propertyLabel: '45 + 34 = ? + 45' },
        options: ['34', '45', '79', '11'],
        correctAnswer: '34',
        hints: [
          { stepNumber: 1, title: 'Perhatikan kedua sisi tanda sama dengan (=)', explanation: 'Di sebelah kiri ada bilangan 45 dan 34.', focusPlace: 'all' },
          { stepNumber: 2, title: 'Tukar posisinya dengan sifat komutatif', explanation: 'Bilangan 45 sudah tertulis di sebelah kanan, sehingga yang belum tertulis adalah 34.', focusPlace: 'all' },
          { stepNumber: 3, title: 'Pastikan hasil keduanya sama', explanation: '45 + 34 = 79 dan 34 + 45 juga 79!', focusPlace: 'all' },
        ],
        successExplanation: 'Tepat! Dengan sifat pertukaran (komutatif), 45 + 34 = 34 + 45 = 79.',
      },
      {
        prompt: 'Sifat apakah yang ditunjukkan oleh (3 + 5) + 4 = 3 + (5 + 4) = 12?',
        context: 'Materi Hal. 46: Mengubah tanda kurung pengelompokan',
        targetNumber: 12,
        visual: { a: 3, b: 5, c: 4, propertyLabel: '(3 + 5) + 4 = 3 + (5 + 4)' },
        options: [
          'Sifat Pengelompokkan (Asosiatif)',
          'Sifat Pertukaran (Komutatif)',
          'Sifat Identitas (Unsur Nol)',
          'Sifat Tertutup',
        ],
        correctAnswer: 'Sifat Pengelompokkan (Asosiatif)',
        hints: [
          { stepNumber: 1, title: 'Perhatikan tanda kurung (...)', explanation: 'Urutan 3, 5, 4 tetap sama, yang berpindah adalah tanda kurung pengelompokannya.', focusPlace: 'all' },
          { stepNumber: 2, title: 'Hitung kedua sisi', explanation: '(3 + 5) + 4 = 8 + 4 = 12 dan 3 + (5 + 4) = 3 + 9 = 12.', focusPlace: 'all' },
          { stepNumber: 3, title: 'Tentukan nama sifatnya', explanation: 'Mengubah pengelompokan tanda kurung disebut Sifat Pengelompokkan (Asosiatif).', focusPlace: 'all' },
        ],
        successExplanation: 'Hebat! Mengubah kelompok tanda kurung pada penjumlahan disebut Sifat Pengelompokkan (Asosiatif).',
      },
    ],
    2: [
      {
        prompt: 'Anto punya 15 karet hijau, 30 kuning, dan 25 merah. Berapa jumlah seluruh karet gelang Anto?',
        context: 'Contoh Soal 1.7 (Hal. 47): Gunakan sifat komutatif & asosiatif agar cepat!',
        targetNumber: 70,
        visual: { a: 15, b: 30, c: 25, propertyLabel: '15 + 30 + 25 = (15 + 25) + 30' },
        options: ['70', '60', '65', '75'],
        correctAnswer: '70',
        hints: [
          { stepNumber: 1, title: 'Tukarkan posisi agar mudah dijumlahkan', explanation: 'Pasangkan 15 + 25 terlebih dahulu karena satuannya 5 + 5 = 10.', focusPlace: 'satuan' },
          { stepNumber: 2, title: 'Kelompokkan pasangan puluhan bulat', explanation: '15 + 25 = 40.', focusPlace: 'puluhan' },
          { stepNumber: 3, title: 'Tambahkan bilangan ketiganya', explanation: '40 + 30 = 70 karet gelang.', focusPlace: 'all' },
        ],
        successExplanation: 'Cerdas! (15 + 25) + 30 = 40 + 30 = 70 karet gelang.',
      },
      {
        prompt: 'Ayah memanen 23 mangga, 27 jeruk, dan 30 apel. Hitung jumlah buah panen ayah menggunakan sifat asosiatif!',
        context: 'Latihan 1.10 No. 4 (Hal. 48)',
        targetNumber: 80,
        visual: { a: 23, b: 27, c: 30, propertyLabel: '(23 + 27) + 30' },
        options: ['80', '70', '83', '90'],
        correctAnswer: '80',
        hints: [
          { stepNumber: 1, title: 'Kelompokkan dua bilangan pertama', explanation: 'Kelompokkan (23 + 27) karena 3 + 7 = 10.', focusPlace: 'satuan' },
          { stepNumber: 2, title: 'Hitung hasil di dalam kurung', explanation: '23 + 27 = 50.', focusPlace: 'puluhan' },
          { stepNumber: 3, title: 'Tambahkan 30 apel', explanation: '50 + 30 = 80 buah.', focusPlace: 'all' },
        ],
        successExplanation: 'Mantap! (23 + 27) + 30 = 50 + 30 = 80 buah.',
      },
      {
        prompt: 'Hitunglah hasil penjumlahan dengan sifat asosiatif: (13 + 23) + 33 = ...',
        context: 'Latihan 1.10 No. 2a (Hal. 48)',
        targetNumber: 69,
        visual: { a: 13, b: 23, c: 33, propertyLabel: '(13 + 23) + 33' },
        options: ['69', '59', '79', '66'],
        correctAnswer: '69',
        hints: [
          { stepNumber: 1, title: 'Hitung yang ada di dalam kurung dulu', explanation: '13 + 23 = 36.', focusPlace: 'all' },
          { stepNumber: 2, title: 'Tambahkan bilangan ketiga', explanation: '36 + 33: satuannya 6 + 3 = 9, puluhannya 3 + 3 = 6.', focusPlace: 'satuan' },
          { stepNumber: 3, title: 'Tulis hasil akhirnya', explanation: '36 + 33 = 69.', focusPlace: 'all' },
        ],
        successExplanation: 'Benar! (13 + 23) + 33 = 36 + 33 = 69.',
      },
      {
        prompt: 'Hitunglah hasil penjumlahan: 21 + 32 + 27 = ... (gunakan pasangan yang tepat!)',
        context: 'Latihan 1.10 No. 1d (Hal. 47)',
        targetNumber: 80,
        visual: { a: 21, b: 32, c: 27, propertyLabel: '21 + 32 + 27' },
        options: ['80', '70', '79', '81'],
        correctAnswer: '80',
        hints: [
          { stepNumber: 1, title: 'Jumlahkan dua bilangan dari kiri atau pasang satuan', explanation: '21 + 32 = 53 (atau 53 + 27).', focusPlace: 'satuan' },
          { stepNumber: 2, title: 'Perhatikan satuannya 3 + 7 = 10', explanation: '53 + 27 -> satuan 3 + 7 = 10 (simpan 1).', focusPlace: 'puluhan' },
          { stepNumber: 3, title: 'Hitung hasil akhirnya', explanation: '53 + 27 = 80.', focusPlace: 'all' },
        ],
        successExplanation: 'Luar biasa! 21 + 32 + 27 = 53 + 27 = 80.',
      },
    ],
    3: [
      {
        prompt: 'Pada penjumlahan 8 + 0 = 8 dan 0 + 8 = 8, angka 0 menunjukkan sifat apa?',
        context: 'Materi Sifat Operasi Penjumlahan (Hal. 46–47)',
        targetNumber: 8,
        visual: { a: 8, b: 0, propertyLabel: '8 + 0 = 8' },
        options: [
          'Sifat Identitas (Unsur Nol)',
          'Sifat Komutatif (Pertukaran)',
          'Sifat Asosiatif (Pengelompokkan)',
          'Sifat Pengurangan',
        ],
        correctAnswer: 'Sifat Identitas (Unsur Nol)',
        hints: [
          { stepNumber: 1, title: 'Amati bilangan yang ditambahkan', explanation: 'Bilangan 8 dijumlahkan dengan angka 0.', focusPlace: 'satuan' },
          { stepNumber: 2, title: 'Perhatikan hasilnya', explanation: 'Hasilnya tetap bilangan itu sendiri, yaitu 8.', focusPlace: 'all' },
          { stepNumber: 3, title: 'Ingat nama sifat unsur nol', explanation: 'Jika ditambah 0 hasilnya tetap bilangan itu sendiri, disebut Sifat Identitas (unsur nol).', focusPlace: 'all' },
        ],
        successExplanation: 'Tepat! Penjumlahan dengan angka 0 menghasilkan bilangan itu sendiri, disebut Sifat Identitas (unsur nol).',
      },
      {
        prompt: 'Hasil 15 + 13 = 28 selalu berupa bilangan cacah juga. Sifat apakah itu?',
        context: 'Materi Sifat Penjumlahan (Hal. 47)',
        targetNumber: 28,
        visual: { a: 15, b: 13, propertyLabel: '15 + 13 = 28 (Bilangan Cacah)' },
        options: [
          'Sifat Tertutup',
          'Sifat Identitas (Unsur Nol)',
          'Sifat Komutatif',
          'Sifat Asosiatif',
        ],
        correctAnswer: 'Sifat Tertutup',
        hints: [
          { stepNumber: 1, title: 'Kenali jenis bilangannya', explanation: '15 dan 13 sama-sama bilangan cacah.', focusPlace: 'all' },
          { stepNumber: 2, title: 'Cek jenis hasil penjumlahannya', explanation: 'Hasilnya (28) juga merupakan bilangan cacah.', focusPlace: 'all' },
          { stepNumber: 3, title: 'Namai sifatnya', explanation: 'Dua bilangan cacah dijumlahkan selalu menghasilkan bilangan cacah lagi disebut Sifat Tertutup.', focusPlace: 'all' },
        ],
        successExplanation: 'Hebat! Dua bilangan cacah yang dijumlahkan selalu menghasilkan bilangan cacah disebut Sifat Tertutup.',
      },
      {
        prompt: 'Lengkapilah sifat asosiatif berikut: 28 + (16 + 37) = (28 + ...) + 37 = 81',
        context: 'Latihan 1.10 No. 2b (Hal. 48)',
        targetNumber: 81,
        visual: { a: 28, b: 16, c: 37, propertyLabel: '28 + (16 + 37) = (28 + ?) + 37' },
        options: ['16', '37', '28', '81'],
        correctAnswer: '16',
        hints: [
          { stepNumber: 1, title: 'Bandingkan urutan ketiga bilangan', explanation: 'Di sebelah kiri urutannya adalah 28, 16, dan 37.', focusPlace: 'all' },
          { stepNumber: 2, title: 'Amati pergeseran tanda kurung', explanation: 'Tanda kurung pindah mengelompokkan 28 dengan bilangan tengah.', focusPlace: 'all' },
          { stepNumber: 3, title: 'Isi bilangan tengahnya', explanation: 'Bilangan tengahnya tetap 16, dan (28 + 16) + 37 = 44 + 37 = 81.', focusPlace: 'all' },
        ],
        successExplanation: 'Brilian! 28 + (16 + 37) = (28 + 16) + 37 = 81.',
      },
    ],
  };

  if (lessonId === 'sifat-penjumlahan') {
    const propPool = propQuestionsByDiff[difficulty];
    const filteredProp = propPool.filter((p) => !excludeNumbers.includes(p.targetNumber));
    const chosenProp = seededPick(filteredProp.length > 0 ? filteredProp : propPool, seed);

    return {
      id: `q-${lessonId}-${difficulty}-${seed}`,
      lessonId,
      difficulty,
      kind: 'addition-property',
      prompt: chosenProp.prompt,
      contextNote: chosenProp.context,
      targetNumber: chosenProp.targetNumber,
      additionVisual: {
        a: chosenProp.visual.a,
        b: chosenProp.visual.b,
        c: chosenProp.visual.c,
        mode: 'sifat',
        propertyLabel: chosenProp.visual.propertyLabel,
      },
      options: deterministicShuffle(chosenProp.options, seed + 29),
      correctAnswer: chosenProp.correctAnswer,
      hints: chosenProp.hints,
      successExplanation: chosenProp.successExplanation,
    };
  }

  if (lessonId === 'pengurangan-tanpa-meminjam') {
    const subPairsByDiff: Record<
      DifficultyLevel,
      Array<{ a: number; b: number; story: string; mode: 'susun-panjang' | 'susun-pendek' | 'cara-samping' }>
    > = {
      1: [
        { a: 48, b: 15, story: 'Gambar 1.8 & Tabel 1.7 (Hal. 50–52): 48 murid naik bus, 15 murid sudah di dalam bus.', mode: 'susun-panjang' },
        { a: 56, b: 44, story: 'Contoh Soal 1.8 (Hal. 53–54): Pengurangan bersusun panjang.', mode: 'susun-panjang' },
        { a: 39, b: 22, story: 'Latihan 1.11 No. 1a (Hal. 54): Cara bersusun panjang.', mode: 'susun-panjang' },
        { a: 47, b: 15, story: 'Latihan 1.11 No. 2a (Hal. 54): Cara bersusun pendek.', mode: 'susun-pendek' },
        { a: 52, b: 21, story: 'Latihan 1.11 No. 2b (Hal. 54): Cara bersusun pendek.', mode: 'susun-pendek' },
      ],
      2: [
        { a: 65, b: 35, story: 'Latihan 1.11 No. 1b (Hal. 54): Cara bersusun panjang.', mode: 'susun-panjang' },
        { a: 78, b: 60, story: 'Latihan 1.11 No. 1c (Hal. 54): Kurangkan bilangan puluhan bulat.', mode: 'cara-samping' },
        { a: 87, b: 56, story: 'Latihan 1.11 No. 1d (Hal. 54): Cara bersusun panjang.', mode: 'susun-panjang' },
        { a: 83, b: 42, story: 'Latihan 1.11 No. 2c (Hal. 54): Cara bersusun pendek.', mode: 'susun-pendek' },
        { a: 98, b: 55, story: 'Latihan 1.11 No. 2d (Hal. 54): Cara bersusun pendek.', mode: 'susun-pendek' },
        { a: 43, b: 22, story: 'Latihan 1.11 No. 3 (Hal. 54): Koperasi sekolah punya 43 pensil, dibeli 22 pensil.', mode: 'susun-pendek' },
        { a: 96, b: 74, story: 'Latihan 1.11 No. 4 (Hal. 54): Komik Fatma 96 halaman, sudah dibaca 74 halaman.', mode: 'susun-pendek' },
        { a: 85, b: 63, story: 'Latihan 1.11 No. 5 (Hal. 54): Pedagang bakso bawa 85 porsi, terjual 63 porsi.', mode: 'susun-pendek' },
      ],
      3: [
        { a: 386, b: 142, story: 'Tantangan 3 angka tanpa meminjam!', mode: 'susun-pendek' },
        { a: 579, b: 235, story: 'Tantangan 3 angka dengan cara bersusun panjang!', mode: 'susun-panjang' },
        { a: 768, b: 413, story: 'Tantangan 3 angka tanpa meminjam!', mode: 'susun-pendek' },
        { a: 894, b: 361, story: 'Tantangan 3 angka tanpa meminjam!', mode: 'susun-panjang' },
      ],
    };

    const poolSub = subPairsByDiff[difficulty];
    const filtered = poolSub.filter((p) => !excludeNumbers.includes(p.a - p.b));
    const pair = seededPick(filtered.length > 0 ? filtered : poolSub, seed);
    const diffVal = pair.a - pair.b;
    const aInfo = uraiNilaiTempat(pair.a);
    const bInfo = uraiNilaiTempat(pair.b);
    const resInfo = uraiNilaiTempat(diffVal);
    const useInput = seed % 2 === 1;

    const unitDiff = aInfo.satuan - bInfo.satuan;
    const tensDiff = aInfo.puluhan - bInfo.puluhan;
    const hundredsDiff = aInfo.ratusan - bInfo.ratusan;

    const hints: StepHint[] =
      pair.a >= 100
        ? [
            {
              stepNumber: 1,
              title: 'Kurangkan kolom Satuan (kanan)',
              explanation: `${aInfo.satuan} − ${bInfo.satuan} = ${unitDiff} satuan.`,
              focusPlace: 'satuan',
            },
            {
              stepNumber: 2,
              title: 'Kurangkan kolom Puluhan (tengah)',
              explanation: `${aInfo.puluhan} − ${bInfo.puluhan} = ${tensDiff} puluhan (${tensDiff * 10}).`,
              focusPlace: 'puluhan',
            },
            {
              stepNumber: 3,
              title: 'Kurangkan Ratusan & gabungkan',
              explanation: `${aInfo.ratusan} − ${bInfo.ratusan} = ${hundredsDiff} ratusan (${hundredsDiff * 100}). Jadi ${pair.a} − ${pair.b} = ${resInfo.formattedNumber}.`,
              focusPlace: 'ratusan',
            },
          ]
        : [
            {
              stepNumber: 1,
              title: 'Kurangkan Satuan (kolom kanan)',
              explanation: `${aInfo.satuan} − ${bInfo.satuan} = ${unitDiff} satuan (cukup dikurangi langsung tanpa meminjam).`,
              focusPlace: 'satuan',
            },
            {
              stepNumber: 2,
              title: 'Kurangkan Puluhan (kolom kiri)',
              explanation: `${aInfo.puluhanValue} − ${bInfo.puluhanValue} = ${tensDiff * 10} (atau ${aInfo.puluhan} − ${bInfo.puluhan} = ${tensDiff} puluhan).`,
              focusPlace: 'puluhan',
            },
            {
              stepNumber: 3,
              title: 'Gabungkan Puluhan dan Satuan',
              explanation: `${tensDiff * 10} + ${unitDiff} = ${resInfo.formattedNumber}.`,
              focusPlace: 'all',
            },
          ];

    const distractorCandidates = new Set<string>([
      resInfo.formattedNumber,
      formatLambangBilangan(diffVal + 10),
      formatLambangBilangan(Math.max(1, diffVal - 10)),
      formatLambangBilangan(diffVal + 2),
      formatLambangBilangan(Math.max(1, diffVal - 1)),
    ]);

    return {
      id: `q-${lessonId}-${difficulty}-${seed}`,
      lessonId,
      difficulty,
      kind: useInput ? 'subtraction-input' : 'subtraction-compute',
      prompt: `Hitunglah hasil pengurangan ${formatLambangBilangan(pair.a)} − ${formatLambangBilangan(pair.b)}!`,
      contextNote: pair.story,
      targetNumber: diffVal,
      subtractionVisual: {
        a: pair.a,
        b: pair.b,
        mode: pair.mode,
        showBorrowHint: false,
      },
      options: useInput ? undefined : deterministicShuffle(Array.from(distractorCandidates).slice(0, 4), seed + 31),
      correctAnswer: resInfo.formattedNumber,
      acceptedAnswers: [String(diffVal), resInfo.formattedNumber],
      hints,
      successExplanation: `Tepat! ${formatLambangBilangan(pair.a)} − ${formatLambangBilangan(pair.b)} = ${resInfo.formattedNumber}.`,
    };
  }

  if (lessonId === 'pengurangan-meminjam') {
    // Lesson 12: pengurangan-meminjam (Hal. 55)
    const borrowPairsByDiff: Record<
      DifficultyLevel,
      Array<{ a: number; b: number; story: string; mode: 'susun-panjang' | 'susun-pendek' }>
    > = {
      1: [
        { a: 56, b: 38, story: 'Gambar 1.9 & Tabel 1.8 (Hal. 55): Ibu menyediakan 56 lontong dan 38 terjual.', mode: 'susun-pendek' },
        { a: 42, b: 17, story: 'Latihan meminjam 1 puluhan: 2 satuan belum cukup dikurangi 7.', mode: 'susun-pendek' },
        { a: 53, b: 26, story: 'Latihan meminjam 1 puluhan pada pengurangan bersusun.', mode: 'susun-panjang' },
        { a: 64, b: 29, story: 'Latihan meminjam 1 puluhan: 4 satuan meminjam 10 dari 6 puluhan.', mode: 'susun-pendek' },
      ],
      2: [
        { a: 71, b: 35, story: 'Pengurangan dengan meminjam: 1 satuan menjadi 11 setelah meminjam.', mode: 'susun-pendek' },
        { a: 82, b: 39, story: 'Pengurangan dengan meminjam: 82 − 39.', mode: 'susun-pendek' },
        { a: 60, b: 24, story: 'Pengurangan angka 0 di satuan: pinjam 1 puluhan agar 0 menjadi 10.', mode: 'susun-pendek' },
        { a: 80, b: 37, story: 'Pengurangan angka 0 di satuan: 80 − 37.', mode: 'susun-panjang' },
        { a: 75, b: 47, story: 'Pengurangan dengan meminjam: 75 − 47.', mode: 'susun-pendek' },
      ],
      3: [
        { a: 90, b: 46, story: 'Tantangan meminjam dari 9 puluhan: 90 − 46.', mode: 'susun-pendek' },
        { a: 74, b: 59, story: 'Tantangan pengurangan selisih belasan: 74 − 59.', mode: 'susun-pendek' },
        { a: 243, b: 118, story: 'Tantangan 3 angka dengan meminjam 1 puluhan!', mode: 'susun-pendek' },
        { a: 362, b: 147, story: 'Tantangan 3 angka dengan meminjam 1 puluhan!', mode: 'susun-panjang' },
      ],
    };

    const poolBorrow = borrowPairsByDiff[difficulty];
    const filteredBorrow = poolBorrow.filter((p) => !excludeNumbers.includes(p.a - p.b));
    const borrowPair = seededPick(filteredBorrow.length > 0 ? filteredBorrow : poolBorrow, seed);
    const borrowDiffVal = borrowPair.a - borrowPair.b;
    const aBInfo = uraiNilaiTempat(borrowPair.a);
    const bBInfo = uraiNilaiTempat(borrowPair.b);
    const resBInfo = uraiNilaiTempat(borrowDiffVal);
    const borrowedUnits = aBInfo.satuan + 10;
    const remainingTens = aBInfo.puluhan - 1;
    const unitResult = borrowedUnits - bBInfo.satuan;
    const tensResult = remainingTens - bBInfo.puluhan;
    const useBorrowInput = seed % 2 === 1;

    const borrowHints: StepHint[] = [
      {
        stepNumber: 1,
        title: 'Cek Satuan & Pinjam 1 Puluhan',
        explanation: `Karena ${aBInfo.satuan} < ${bBInfo.satuan}, pinjam 1 puluhan (= 10 satuan) dari ${aBInfo.puluhan} puluhan. Sekarang satuannya menjadi ${borrowedUnits} dan puluhannya tinggal ${remainingTens}.`,
        focusPlace: 'satuan',
      },
      {
        stepNumber: 2,
        title: 'Kurangkan kolom Satuan',
        explanation: `${borrowedUnits} − ${bBInfo.satuan} = ${unitResult} satuan. Tulis ${unitResult} di bawah satuan.`,
        focusPlace: 'satuan',
      },
      {
        stepNumber: 3,
        title: 'Kurangkan Puluhan yang tersisa',
        explanation:
          borrowPair.a >= 100
            ? `Puluhan: ${remainingTens} − ${bBInfo.puluhan} = ${tensResult}; ratusan: ${aBInfo.ratusan} − ${bBInfo.ratusan} = ${aBInfo.ratusan - bBInfo.ratusan}. Hasilnya ${resBInfo.formattedNumber}.`
            : `Puluhan: ${remainingTens} − ${bBInfo.puluhan} = ${tensResult} puluhan. Jadi hasilnya ${resBInfo.formattedNumber}.`,
        focusPlace: 'puluhan',
      },
    ];

    const forgotBorrowTensTrap = borrowDiffVal + 10;
    const reversedUnitsTrap = (aBInfo.puluhan - bBInfo.puluhan) * 10 + Math.abs(bBInfo.satuan - aBInfo.satuan);
    const borrowDistractors = new Set<string>([
      resBInfo.formattedNumber,
      formatLambangBilangan(forgotBorrowTensTrap),
      formatLambangBilangan(reversedUnitsTrap > 0 ? reversedUnitsTrap : borrowDiffVal + 2),
      formatLambangBilangan(Math.max(1, borrowDiffVal - 10)),
    ]);
    for (const fallbackVal of [borrowDiffVal + 1, Math.max(1, borrowDiffVal - 1), borrowDiffVal + 11]) {
      if (borrowDistractors.size >= 4) break;
      borrowDistractors.add(formatLambangBilangan(fallbackVal));
    }

    return {
      id: `q-${lessonId}-${difficulty}-${seed}`,
      lessonId,
      difficulty,
      kind: useBorrowInput ? 'subtraction-input' : 'subtraction-compute',
      prompt: `Hitunglah ${formatLambangBilangan(borrowPair.a)} − ${formatLambangBilangan(borrowPair.b)} dengan teknik meminjam!`,
      contextNote: borrowPair.story,
      targetNumber: borrowDiffVal,
      subtractionVisual: {
        a: borrowPair.a,
        b: borrowPair.b,
        mode: borrowPair.mode,
        showBorrowHint: true,
      },
      options: useBorrowInput ? undefined : deterministicShuffle(Array.from(borrowDistractors).slice(0, 4), seed + 37),
      correctAnswer: resBInfo.formattedNumber,
      acceptedAnswers: [String(borrowDiffVal), resBInfo.formattedNumber],
      hints: borrowHints,
      successExplanation: `Hebat! Setelah meminjam 1 puluhan (${borrowedUnits} − ${bBInfo.satuan} = ${unitResult} dan ${remainingTens} − ${bBInfo.puluhan} = ${tensResult}), hasilnya ${resBInfo.formattedNumber}.`,
    };
  }

  if (lessonId === 'kalimat-matematika-hilang') {
    // Lesson 13: Hal. 58-59 Mengisi Nilai yang Belum Diketahui
    if (difficulty === 3 && seed % 4 === 0) {
      return {
        id: `q-${lessonId}-${difficulty}-${seed}`,
        lessonId,
        difficulty,
        kind: 'critical-thinking',
        prompt: 'Bagaimana cara membuktikan bahwa 28 + 11 = 39 menggunakan penjumlahan bersusun panjang?',
        contextNote: 'Ayo, Berpikir Kritis (Hal. 59 — Cerita Pensil Warna Kakak & Amir)',
        targetNumber: 39,
        missingValueVisual: {
          left: 28,
          right: 11,
          result: 39,
          operator: '+',
          storyLabel: 'Pembuktian 28 + 11 = 39',
          inverseExpression: '28 = 20 + 8 dan 11 = 10 + 1',
        },
        options: [
          '(20 + 10) + (8 + 1) = 30 + 9 = 39',
          '(20 + 8) + (10 + 1) = 28 + 1 = 29',
          '(2 + 1) + (8 + 1) = 3 + 9 = 12',
          '(30 + 10) + (9 + 1) = 40 + 10 = 50',
        ],
        correctAnswer: '(20 + 10) + (8 + 1) = 30 + 9 = 39',
        hints: [
          {
            stepNumber: 1,
            title: 'Uraikan kedua bilangan menjadi puluhan dan satuan',
            explanation: '28 = 20 + 8 dan 11 = 10 + 1.',
            focusPlace: 'all',
          },
          {
            stepNumber: 2,
            title: 'Kelompokkan puluhan dengan puluhan, satuan dengan satuan',
            explanation: 'Puluhan: 20 + 10 = 30. Satuan: 8 + 1 = 9.',
            focusPlace: 'puluhan',
          },
          {
            stepNumber: 3,
            title: 'Gabungkan hasilnya',
            explanation: '30 + 9 = 39! Terbukti benar bahwa 28 + 11 = 39.',
            focusPlace: 'all',
          },
        ],
        successExplanation: 'Mantap! Dengan bersusun panjang: (20 + 10) + (8 + 1) = 30 + 9 = 39.',
      };
    }

    type MissingCase = {
      left: number | null;
      right: number | null;
      result: number;
      operator: '+' | '-';
      answer: number;
      prompt: string;
      story: string;
      inverse: string;
      step1: string;
      step2: string;
      step3: string;
    };

    const casesByDiff: Record<DifficultyLevel, MissingCase[]> = {
      1: [
        {
          left: 28,
          right: null,
          result: 39,
          operator: '+',
          answer: 11,
          prompt: 'Di loker ada 28 pensil warna. Setelah ditambah 1 kotak dari Amir, jumlahnya menjadi 39. Isi titik-titik pada 28 + ... = 39!',
          story: 'Gambar 1.10 (Hal. 59): Pensil warna Kakak dan Amir.',
          inverse: '39 − 28 = 11',
          step1: 'Kita mencari angka tambahan agar 28 menjadi 39.',
          step2: 'Gunakan kebalikan penjumlahan, yaitu pengurangan: 39 − 28.',
          step3: 'Kurangi satuan (9 − 8 = 1) dan puluhan (3 − 2 = 1), hasilnya 11.',
        },
        {
          left: 15,
          right: null,
          result: 29,
          operator: '+',
          answer: 14,
          prompt: 'Lengkapi nilai yang belum diketahui pada kalimat matematika: 15 + ... = 29',
          story: 'Kalimat Matematika Penjumlahan (Hal. 58–59)',
          inverse: '29 − 15 = 14',
          step1: 'Angka kedua belum diketahui dalam 15 + ... = 29.',
          step2: 'Hitung dengan pengurangan balik: 29 − 15.',
          step3: 'Satuan 9 − 5 = 4 dan puluhan 2 − 1 = 1, jadi jawabannya 14.',
        },
        {
          left: null,
          right: 22,
          result: 38,
          operator: '+',
          answer: 16,
          prompt: 'Lengkapi nilai yang belum diketahui pada kalimat matematika: ... + 22 = 38',
          story: 'Kalimat Matematika Penjumlahan (Hal. 58–59)',
          inverse: '38 − 22 = 16',
          step1: 'Karena penjumlahan bersifat komutatif, kita bisa mengurangi hasil dengan 22.',
          step2: 'Hitung 38 − 22 secara bersusun.',
          step3: '8 − 2 = 6 dan 3 − 2 = 1, sehingga angka yang hilang adalah 16.',
        },
        {
          left: 34,
          right: null,
          result: 47,
          operator: '+',
          answer: 13,
          prompt: 'Di rak kelas ada 34 buku cerita. Setelah ditambah seikat buku baru, jumlahnya 47 buku. Berapa nilai ... pada 34 + ... = 47?',
          story: 'Latihan Kalimat Matematika Hilang (Hal. 58–59)',
          inverse: '47 − 34 = 13',
          step1: 'Cari tambahan buku agar 34 menjadi 47.',
          step2: 'Gunakan operasi kebalikan: 47 − 34.',
          step3: '7 − 4 = 3 dan 4 − 3 = 1, sehingga hasilnya 13.',
        },
      ],
      2: [
        {
          left: 45,
          right: null,
          result: 22,
          operator: '-',
          answer: 23,
          prompt: 'Lengkapi nilai yang belum diketahui pada pengurangan: 45 − ... = 22',
          story: 'Kalimat Matematika Pengurangan (Hal. 58)',
          inverse: '45 − 22 = 23',
          step1: '45 dikurangi berapa supaya bersisa 22?',
          step2: 'Hitung selisihnya dengan 45 − 22.',
          step3: '5 − 2 = 3 dan 4 − 2 = 2 -> 23. Cek: 45 − 23 = 22!',
        },
        {
          left: 37,
          right: null,
          result: 55,
          operator: '+',
          answer: 18,
          prompt: 'Isilah bilangan yang belum diketahui pada: 37 + ... = 55',
          story: 'Penjumlahan dengan kebalikan pengurangan meminjam (Hal. 58–59)',
          inverse: '55 − 37 = 18',
          step1: 'Gunakan pengurangan balik: 55 − 37.',
          step2: 'Pinjam 1 puluhan: 15 − 7 = 8 dan puluhan sisa 4 − 3 = 1.',
          step3: 'Hasilnya 18! Cek: 37 + 18 = 55.',
        },
        {
          left: null,
          right: 26,
          result: 51,
          operator: '+',
          answer: 25,
          prompt: 'Tentukan angka yang tepat untuk mengisi kotak kosong: ... + 26 = 51',
          story: 'Kalimat Matematika Penjumlahan (Hal. 58–59)',
          inverse: '51 − 26 = 25',
          step1: 'Kurangkan hasil (51) dengan bilangan yang diketahui (26).',
          step2: 'Pada 51 − 26, pinjam 1 puluhan: 11 − 6 = 5 dan 4 − 2 = 2.',
          step3: 'Jadi angka yang hilang adalah 25 (25 + 26 = 51).',
        },
        {
          left: 68,
          right: null,
          result: 49,
          operator: '-',
          answer: 19,
          prompt: 'Fatma memiliki 68 stiker. Setelah dibagikan ke teman, tersisa 49 stiker. Berapa stiker yang dibagikan (68 − ... = 49)?',
          story: 'Soal Cerita Nilai Hilang Pengurangan (Hal. 58)',
          inverse: '68 − 49 = 19',
          step1: 'Cari berapa stiker yang berkurang dari 68 menjadi 49.',
          step2: 'Hitung 68 − 49 dengan meminjam: 18 − 9 = 9 dan 5 − 4 = 1.',
          step3: 'Ada 19 stiker yang dibagikan! Cek: 68 − 19 = 49.',
        },
      ],
      3: [
        {
          left: null,
          right: 18,
          result: 34,
          operator: '-',
          answer: 52,
          prompt: 'Tantangan! Bilangan berapakah yang jika dikurangi 18 hasilnya 34 (... − 18 = 34)?',
          story: 'Tantangan Operasi Kebalikan Pengurangan (Hal. 58–59)',
          inverse: '34 + 18 = 52',
          step1: 'Angka awal harus LEBIH BESAR dari 34 karena sudah dikurangi 18.',
          step2: 'Gunakan kebalikan pengurangan, yaitu penjumlahan: 34 + 18.',
          step3: '4 + 8 = 12 (tulis 2, simpan 1), 1 + 3 + 1 = 5 -> 52! Cek: 52 − 18 = 34.',
        },
        {
          left: null,
          right: 27,
          result: 48,
          operator: '-',
          answer: 75,
          prompt: 'Ibu menjual 27 kue sehingga sisa kue tinggal 48 buah. Berapa kue mula-mula (... − 27 = 48)?',
          story: 'Tantangan Cerita Nilai Hilang (Hal. 58–59)',
          inverse: '48 + 27 = 75',
          step1: 'Untuk mencari jumlah mula-mula sebelum dikurangi 27, jumlahkan sisa dan yang terjual.',
          step2: 'Hitung 48 + 27: satuan 8 + 7 = 15 (tulis 5, simpan 1).',
          step3: 'Puluhan 1 + 4 + 2 = 7, jadi mula-mula ada 75 kue!',
        },
        {
          left: 46,
          right: null,
          result: 80,
          operator: '+',
          answer: 34,
          prompt: 'Tentukan bilangan yang hilang pada: 46 + ... = 80',
          story: 'Tantangan Bilangan Genap Puluhan (Hal. 58–59)',
          inverse: '80 − 46 = 34',
          step1: 'Gunakan pengurangan balik: 80 − 46.',
          step2: 'Pinjam 1 puluhan dari 8 puluhan: 10 − 6 = 4, lalu 7 − 4 = 3.',
          step3: 'Jawabannya 34! Cek: 46 + 34 = 80.',
        },
      ],
    };

    const poolCases = casesByDiff[difficulty];
    const filteredCases = poolCases.filter((c) => !excludeNumbers.includes(c.answer));
    const chosen = seededPick(filteredCases.length > 0 ? filteredCases : poolCases, seed);
    const useInput = seed % 2 === 1;
    const ansStr = formatLambangBilangan(chosen.answer);
    const distractors = new Set<string>([
      ansStr,
      formatLambangBilangan(chosen.answer + 10),
      formatLambangBilangan(Math.max(1, chosen.answer - 10)),
      formatLambangBilangan(chosen.answer + 2),
      formatLambangBilangan(Math.max(1, chosen.answer - 1)),
    ]);

    return {
      id: `q-${lessonId}-${difficulty}-${seed}`,
      lessonId,
      difficulty,
      kind: useInput ? 'missing-value-input' : 'missing-value-choice',
      prompt: chosen.prompt,
      contextNote: chosen.story,
      targetNumber: chosen.answer,
      missingValueVisual: {
        left: chosen.left,
        right: chosen.right,
        result: chosen.result,
        operator: chosen.operator,
        storyLabel: chosen.story,
        inverseExpression: chosen.inverse,
      },
      options: useInput ? undefined : deterministicShuffle(Array.from(distractors).slice(0, 4), seed + 41),
      correctAnswer: ansStr,
      acceptedAnswers: [String(chosen.answer), ansStr],
      hints: [
        { stepNumber: 1, title: 'Pahami bagian yang dicari', explanation: chosen.step1, focusPlace: 'all' },
        { stepNumber: 2, title: 'Gunakan operasi kebalikan', explanation: chosen.step2, focusPlace: 'puluhan' },
        { stepNumber: 3, title: 'Hitung & buktikan jawabannya', explanation: chosen.step3, focusPlace: 'satuan' },
      ],
      successExplanation: `Cermat! ${chosen.inverse}, sehingga nilai yang tepat adalah ${ansStr}.`,
    };
  }

  if (lessonId === 'pola-warna-bentuk') {
    // Lesson 14: Hal. 75-76, 82 Pola Warna & Pola Bentuk
    type SeqQuestion = {
      idNum: number;
      prompt: string;
      context: string;
      caption: string;
      items: PatternSequenceItem[];
      options: string[];
      correctAnswer: string;
      hints: [string, string, string];
      success: string;
    };

    const seqByDiff: Record<DifficultyLevel, SeqQuestion[]> = {
      1: [
        {
          idNum: 751,
          prompt: 'Amati pola warna lingkaran berikut. Lingkaran warna apakah yang muncul selanjutnya?',
          context: 'Gambar 2.1a Pola Warna (Hal. 75–76)',
          caption: 'Biru, Merah, Kuning, Biru, Merah, Kuning, ...',
          items: [
            { shape: 'circle', color: 'blue', label: 'Biru' },
            { shape: 'circle', color: 'red', label: 'Merah' },
            { shape: 'circle', color: 'yellow', label: 'Kuning' },
            { shape: 'circle', color: 'blue', label: 'Biru' },
            { shape: 'circle', color: 'red', label: 'Merah' },
            { shape: 'circle', color: 'yellow', label: 'Kuning' },
          ],
          options: ['Lingkaran Biru', 'Lingkaran Merah', 'Lingkaran Kuning', 'Lingkaran Hijau'],
          correctAnswer: 'Lingkaran Biru',
          hints: [
            'Lihat urutan warnanya dari kiri: Biru, Merah, Kuning.',
            'Setelah Kuning, pola kembali ke warna pertama yaitu Biru.',
            'Jadi gambar setelah Kuning terakhir adalah Lingkaran Biru.',
          ],
          success: 'Hebat! Aturannya berulang Biru – Merah – Kuning, jadi berikutnya adalah Lingkaran Biru.',
        },
        {
          idNum: 752,
          prompt: 'Amati pola bentuk bintang berikut. Bentuk bintang apakah yang muncul selanjutnya?',
          context: 'Gambar 2.1b Pola Bentuk (Hal. 75)',
          caption: 'Segi-6 Oranye, Segi-6 Oranye, Segi-5 Merah Muda, ...',
          items: [
            { shape: 'star6', color: 'orange', label: 'Segi-6' },
            { shape: 'star6', color: 'orange', label: 'Segi-6' },
            { shape: 'star5', color: 'pink', label: 'Segi-5' },
            { shape: 'star6', color: 'orange', label: 'Segi-6' },
            { shape: 'star6', color: 'orange', label: 'Segi-6' },
            { shape: 'star5', color: 'pink', label: 'Segi-5' },
          ],
          options: [
            'Bintang segi-6 oranye',
            'Bintang segi-5 merah muda',
            'Lingkaran kuning',
            'Segitiga biru',
          ],
          correctAnswer: 'Bintang segi-6 oranye',
          hints: [
            'Hitung inti polanya: dua Bintang segi-6 oranye, lalu satu Bintang segi-5 merah muda.',
            'Pola terakhir berakhir pada Bintang segi-5 merah muda.',
            'Maka pola dimulai kembali dari awal: Bintang segi-6 oranye!',
          ],
          success: 'Tepat! Pola bentuknya adalah A–A–B (Segi-6, Segi-6, Segi-5), jadi berikutnya Bintang segi-6 oranye.',
        },
        {
          idNum: 761,
          prompt: 'Lanjutkan pola gabungan bentuk dan warna pada Aktivitas Kelompok 2.1 berikut!',
          context: 'Aktivitas Kelompok 2.1 (Hal. 76)',
          caption: 'Segitiga biru, Segitiga merah muda, Lingkaran kuning, ...',
          items: [
            { shape: 'triangle', color: 'blue', label: 'Segitiga Biru' },
            { shape: 'triangle', color: 'pink', label: 'Segitiga Pink' },
            { shape: 'circle', color: 'yellow', label: 'Lingkaran Kuning' },
            { shape: 'triangle', color: 'blue', label: 'Segitiga Biru' },
            { shape: 'triangle', color: 'pink', label: 'Segitiga Pink' },
            { shape: 'circle', color: 'yellow', label: 'Lingkaran Kuning' },
          ],
          options: ['Segitiga biru', 'Segitiga merah muda', 'Lingkaran kuning', 'Lingkaran biru'],
          correctAnswer: 'Segitiga biru',
          hints: [
            'Kelompokkan per 3 gambar: (Segitiga biru, Segitiga merah muda, Lingkaran kuning).',
            'Kelompok kedua berakhir di Lingkaran kuning.',
            'Gambar berikutnya memulai kelompok ketiga: Segitiga biru!',
          ],
          success: 'Benar sekali! Setelah Lingkaran kuning, urutan kembali ke Segitiga biru.',
        },
        {
          idNum: 822,
          prompt: 'Amati deretan warna jajargenjang berikut. Warna apakah yang tepat untuk mengisi tanda tanya?',
          context: 'Latihan 2.1 No. 1b (Hal. 82)',
          caption: 'Merah, Ungu, Biru, Merah, Ungu, ...',
          items: [
            { shape: 'parallelogram', color: 'red', label: 'Merah' },
            { shape: 'parallelogram', color: 'purple', label: 'Ungu' },
            { shape: 'parallelogram', color: 'blue', label: 'Biru' },
            { shape: 'parallelogram', color: 'red', label: 'Merah' },
            { shape: 'parallelogram', color: 'purple', label: 'Ungu' },
          ],
          options: ['Jajargenjang Biru', 'Jajargenjang Merah', 'Jajargenjang Ungu', 'Jajargenjang Kuning'],
          correctAnswer: 'Jajargenjang Biru',
          hints: [
            'Cek 3 warna pertama: Merah, Ungu, Biru.',
            'Pada pengulangan kedua sudah muncul Merah lalu Ungu.',
            'Warna yang melengkapi setelah Ungu adalah Jajargenjang Biru!',
          ],
          success: 'Mantap! Aturan warnanya Merah – Ungu – Biru, jadi berikutnya Jajargenjang Biru.',
        },
      ],
      2: [
        {
          idNum: 821,
          prompt: 'Tentukan bentuk bangun datar yang muncul selanjutnya pada pola Latihan 2.1 No. 1a!',
          context: 'Latihan 2.1 No. 1a (Hal. 82)',
          caption: 'Trapesium hijau, Segilima oranye, Segilima oranye, ...',
          items: [
            { shape: 'trapezoid', color: 'green', label: 'Trapesium' },
            { shape: 'pentagon', color: 'orange', label: 'Segilima' },
            { shape: 'pentagon', color: 'orange', label: 'Segilima' },
            { shape: 'trapezoid', color: 'green', label: 'Trapesium' },
            { shape: 'pentagon', color: 'orange', label: 'Segilima' },
            { shape: 'pentagon', color: 'orange', label: 'Segilima' },
          ],
          options: ['Trapesium hijau', 'Segilima oranye', 'Segitiga hijau', 'Lingkaran oranye'],
          correctAnswer: 'Trapesium hijau',
          hints: [
            'Perhatikan inti polanya: 1 Trapesium hijau diikuti 2 Segilima oranye.',
            'Di bagian akhir sudah ada 2 Segilima oranye berurutan.',
            'Maka bangun selanjutnya kembali ke Trapesium hijau.',
          ],
          success: 'Cermat! Setelah dua Segilima oranye, polanya kembali ke Trapesium hijau.',
        },
        {
          idNum: 753,
          prompt: 'Pada pola Biru – Merah – Kuning, jika gambar terakhir adalah Lingkaran Merah, warna apakah selanjutnya?',
          context: 'Pengembangan Gambar 2.1a (Hal. 75–76)',
          caption: 'Biru, Merah, Kuning, Biru, Merah, ...',
          items: [
            { shape: 'circle', color: 'blue', label: 'Biru' },
            { shape: 'circle', color: 'red', label: 'Merah' },
            { shape: 'circle', color: 'yellow', label: 'Kuning' },
            { shape: 'circle', color: 'blue', label: 'Biru' },
            { shape: 'circle', color: 'red', label: 'Merah' },
          ],
          options: ['Lingkaran Kuning', 'Lingkaran Biru', 'Lingkaran Merah', 'Lingkaran Ungu'],
          correctAnswer: 'Lingkaran Kuning',
          hints: [
            'Perhatikan urutan inti: Biru -> Merah -> Kuning.',
            'Lihat warna tepat sebelum tanda tanya: Merah.',
            'Sesudah Merah selalu muncul Lingkaran Kuning!',
          ],
          success: 'Betul! Setelah warna Merah pada pola Biru – Merah – Kuning adalah Lingkaran Kuning.',
        },
        {
          idNum: 762,
          prompt: 'Pada pola Aktivitas 2.1 di bawah, bangun apakah yang berada tepat sesudah Segitiga biru?',
          context: 'Aktivitas Kelompok 2.1 (Hal. 76)',
          caption: 'Segitiga biru, Segitiga pink, Lingkaran kuning, Segitiga biru, ...',
          items: [
            { shape: 'triangle', color: 'blue', label: 'Segitiga Biru' },
            { shape: 'triangle', color: 'pink', label: 'Segitiga Pink' },
            { shape: 'circle', color: 'yellow', label: 'Lingkaran Kuning' },
            { shape: 'triangle', color: 'blue', label: 'Segitiga Biru' },
          ],
          options: ['Segitiga merah muda', 'Lingkaran kuning', 'Segitiga biru', 'Trapesium hijau'],
          correctAnswer: 'Segitiga merah muda',
          hints: [
            'Inti pola adalah: (1) Segitiga biru, (2) Segitiga merah muda, (3) Lingkaran kuning.',
            'Gambar keempat adalah Segitiga biru (urutan ke-1).',
            'Maka urutan ke-2 setelahnya adalah Segitiga merah muda.',
          ],
          success: 'Tepat! Sesudah Segitiga biru pada pola tersebut adalah Segitiga merah muda.',
        },
      ],
      3: [
        {
          idNum: 754,
          prompt: 'Pada pola warna Biru, Merah, Kuning (berulang terus), warna apakah yang muncul di urutan ke-8?',
          context: 'Tantangan Penalaran Pola Warna (Hal. 75–76)',
          caption: '1:Biru, 2:Merah, 3:Kuning, 4:Biru, 5:Merah, 6:Kuning, 7:?, 8:?',
          items: [
            { shape: 'circle', color: 'blue', label: '1' },
            { shape: 'circle', color: 'red', label: '2' },
            { shape: 'circle', color: 'yellow', label: '3' },
            { shape: 'circle', color: 'blue', label: '4' },
            { shape: 'circle', color: 'red', label: '5' },
            { shape: 'circle', color: 'yellow', label: '6' },
          ],
          options: ['Lingkaran Merah', 'Lingkaran Biru', 'Lingkaran Kuning', 'Lingkaran Hijau'],
          correctAnswer: 'Lingkaran Merah',
          hints: [
            'Urutan ke-6 adalah Kuning (akhir siklus ke-2).',
            'Lanjutkan hitungannya: urutan ke-7 kembali ke Biru.',
            'Maka urutan ke-8 setelah Biru adalah Lingkaran Merah!',
          ],
          success: 'Luar biasa! Urutan ke-7 = Biru dan urutan ke-8 = Lingkaran Merah.',
        },
        {
          idNum: 825,
          prompt: 'Pada pola Trapesium hijau, Segilima oranye, Segilima oranye (berulang), bangun apakah urutan ke-8?',
          context: 'Tantangan Latihan 2.1 No. 1a (Hal. 82)',
          caption: '1:Trap, 2:Segi5, 3:Segi5, 4:Trap, 5:Segi5, 6:Segi5, 7:?, 8:?',
          items: [
            { shape: 'trapezoid', color: 'green', label: '1' },
            { shape: 'pentagon', color: 'orange', label: '2' },
            { shape: 'pentagon', color: 'orange', label: '3' },
            { shape: 'trapezoid', color: 'green', label: '4' },
            { shape: 'pentagon', color: 'orange', label: '5' },
            { shape: 'pentagon', color: 'orange', label: '6' },
          ],
          options: ['Segilima oranye', 'Trapesium hijau', 'Jajargenjang biru', 'Lingkaran kuning'],
          correctAnswer: 'Segilima oranye',
          hints: [
            'Setiap 3 gambar berulang: ke-1 dan ke-4 adalah Trapesium hijau.',
            'Berarti urutan ke-7 adalah Trapesium hijau.',
            'Maka urutan ke-8 tepat setelah Trapesium adalah Segilima oranye!',
          ],
          success: 'Keren! Karena ke-7 Trapesium hijau, maka urutan ke-8 adalah Segilima oranye.',
        },
        {
          idNum: 826,
          prompt: 'Pola berulang 4 gambar: Segitiga biru, Lingkaran kuning, Trapesium hijau, Segilima oranye. Apa gambar ke-6?',
          context: 'Tantangan Pola 4 Unsur (Bab 2)',
          caption: '1:Segitiga, 2:Lingkaran, 3:Trapesium, 4:Segilima, 5:Segitiga, 6:?',
          items: [
            { shape: 'triangle', color: 'blue', label: '1' },
            { shape: 'circle', color: 'yellow', label: '2' },
            { shape: 'trapezoid', color: 'green', label: '3' },
            { shape: 'pentagon', color: 'orange', label: '4' },
            { shape: 'triangle', color: 'blue', label: '5' },
          ],
          options: ['Lingkaran kuning', 'Trapesium hijau', 'Segilima oranye', 'Segitiga biru'],
          correctAnswer: 'Lingkaran kuning',
          hints: [
            'Inti pola berisi 4 bangun berbeda.',
            'Urutan ke-5 mengulang bangun ke-1 (Segitiga biru).',
            'Jadi urutan ke-6 mengulang bangun ke-2, yaitu Lingkaran kuning!',
          ],
          success: 'Hebat! Urutan ke-6 mengulang gambar ke-2 yaitu Lingkaran kuning.',
        },
      ],
    };

    const poolSeq = seqByDiff[difficulty];
    const filteredSeq = poolSeq.filter((q) => !excludeNumbers.includes(q.idNum));
    const chosen = seededPick(filteredSeq.length > 0 ? filteredSeq : poolSeq, seed);

    return {
      id: `q-${lessonId}-${difficulty}-${seed}`,
      lessonId,
      difficulty,
      kind: 'pattern-choice',
      prompt: chosen.prompt,
      contextNote: chosen.context,
      targetNumber: chosen.idNum,
      patternVisual: {
        variant: 'sequence',
        caption: chosen.caption,
        items: chosen.items,
        showMysteryEnd: true,
      },
      options: deterministicShuffle(chosen.options, seed + 43),
      correctAnswer: chosen.correctAnswer,
      hints: [
        { stepNumber: 1, title: 'Temukan inti pola berulang', explanation: chosen.hints[0], focusPlace: 'all' },
        { stepNumber: 2, title: 'Cek posisi terakhir yang diketahui', explanation: chosen.hints[1], focusPlace: 'all' },
        { stepNumber: 3, title: 'Tentukan gambar selanjutnya', explanation: chosen.hints[2], focusPlace: 'all' },
      ],
      successExplanation: chosen.success,
    };
  }

  if (lessonId === 'pola-membesar-mengecil') {
    // Lesson 15: Hal. 77-79 Pola Gambar Membesar & Mengecil
    type SizeQuestion = {
      idNum: number;
      prompt: string;
      context: string;
      caption: string;
      items: PatternSequenceItem[];
      showMysteryEnd?: boolean;
      options: string[];
      correctAnswer: string;
      hints: [string, string, string];
      success: string;
    };

    const sizeByDiff: Record<DifficultyLevel, SizeQuestion[]> = {
      1: [
        {
          idNum: 771,
          prompt: 'Amati ukuran kubus hijau dari kiri ke kanan. Termasuk jenis pola gambar apakah susunan ini?',
          context: 'Aktivitas Mandiri 2.1 Pola Pertama (Hal. 77)',
          caption: 'Kubus hijau dari ukuran kecil menuju besar',
          items: [
            { shape: 'cube', color: 'green', size: 1, label: '1' },
            { shape: 'cube', color: 'green', size: 2, label: '2' },
            { shape: 'cube', color: 'green', size: 3, label: '3' },
            { shape: 'cube', color: 'green', size: 4, label: '4' },
            { shape: 'cube', color: 'green', size: 5, label: '5' },
          ],
          options: [
            'Pola gambar membesar',
            'Pola gambar mengecil',
            'Pola warna berulang',
            'Pola ukuran tetap',
          ],
          correctAnswer: 'Pola gambar membesar',
          hints: [
            'Lihat kubus paling kiri (ukuran paling kecil).',
            'Bandingkan ke arah kanan: setiap kubus bertambah besar.',
            'Susunan dari kecil ke besar disebut pola gambar membesar.',
          ],
          success: 'Betul! Kubus hijau tersusun dari kecil ke besar sehingga disebut pola gambar membesar.',
        },
        {
          idNum: 772,
          prompt: 'Amati ukuran segitiga oranye dari kiri ke kanan. Termasuk jenis pola gambar apakah susunan ini?',
          context: 'Aktivitas Mandiri 2.1 Pola Kedua (Hal. 77)',
          caption: 'Segitiga oranye dari ukuran besar menuju kecil',
          items: [
            { shape: 'triangle', color: 'orange', size: 5, label: '1' },
            { shape: 'triangle', color: 'orange', size: 4, label: '2' },
            { shape: 'triangle', color: 'orange', size: 3, label: '3' },
            { shape: 'triangle', color: 'orange', size: 2, label: '4' },
            { shape: 'triangle', color: 'orange', size: 1, label: '5' },
          ],
          options: [
            'Pola gambar mengecil',
            'Pola gambar membesar',
            'Pola warna selang-seling',
            'Pola jumlah bertambah',
          ],
          correctAnswer: 'Pola gambar mengecil',
          hints: [
            'Lihat segitiga paling kiri (paling besar).',
            'Semakin ke kanan, ukuran segitiganya semakin kecil.',
            'Susunan dari besar ke kecil disebut pola gambar mengecil.',
          ],
          success: 'Tepat! Segitiga oranye tersusun dari besar ke kecil sehingga disebut pola gambar mengecil.',
        },
        {
          idNum: 781,
          prompt: 'Susunan 5 tabung ungu di bawah merupakan Contoh Soal 2.1. Bagaimanakah arah susunan ukurannya?',
          context: 'Contoh Soal 2.1 (Hal. 78)',
          caption: '5 tabung ungu disusun rapi dari kiri ke kanan',
          items: [
            { shape: 'cylinder', color: 'purple', size: 1, label: 'A' },
            { shape: 'cylinder', color: 'purple', size: 2, label: 'B' },
            { shape: 'cylinder', color: 'purple', size: 3, label: 'C' },
            { shape: 'cylinder', color: 'purple', size: 4, label: 'D' },
            { shape: 'cylinder', color: 'purple', size: 5, label: 'E' },
          ],
          options: [
            'Pola susunan membesar (terkecil ke terbesar)',
            'Pola susunan mengecil (terbesar ke terkecil)',
            'Pola acak tanpa aturan',
            'Semua tabung berukuran sama',
          ],
          correctAnswer: 'Pola susunan membesar (terkecil ke terbesar)',
          hints: [
            'Tabung A di paling kiri memiliki ukuran paling kecil.',
            'Tabung B, C, D, hingga E makin tinggi dan lebar.',
            'Jadi ini adalah pola susunan membesar (terkecil ke terbesar).',
          ],
          success: 'Mantap! Tabung ungu disusun dari yang terkecil ke terbesar (pola susunan membesar).',
        },
        {
          idNum: 791,
          prompt: 'Sekarang 5 tabung ungu dibalik susunannya seperti gambar di bawah. Disebut pola apakah susunan ini?',
          context: 'Lanjutan Contoh Soal 2.1 (Hal. 79)',
          caption: '5 tabung ungu dari paling besar menuju paling kecil',
          items: [
            { shape: 'cylinder', color: 'purple', size: 5, label: '1' },
            { shape: 'cylinder', color: 'purple', size: 4, label: '2' },
            { shape: 'cylinder', color: 'purple', size: 3, label: '3' },
            { shape: 'cylinder', color: 'purple', size: 2, label: '4' },
            { shape: 'cylinder', color: 'purple', size: 1, label: '5' },
          ],
          options: [
            'Pola susunan mengecil',
            'Pola susunan membesar',
            'Pola bentuk bergantian',
            'Pola bertambah +1',
          ],
          correctAnswer: 'Pola susunan mengecil',
          hints: [
            'Tabung 1 di paling kiri paling besar.',
            'Semakin ke kanan, ukuran tabung makin kecil sampai tabung 5.',
            'Susunan terbesar ke terkecil disebut pola susunan mengecil.',
          ],
          success: 'Hebat! Susunan dari tabung terbesar ke terkecil adalah pola susunan mengecil.',
        },
      ],
      2: [
        {
          idNum: 773,
          prompt: 'Diberikan 4 lingkaran biru yang membentuk pola membesar. Ukuran lingkaran ke-5 yang tepat adalah...',
          context: 'Latihan Aktivitas Mandiri 2.1 (Hal. 77)',
          caption: 'Lingkaran ukuran 1, 2, 3, 4, ...',
          items: [
            { shape: 'circle', color: 'sky', size: 1, label: '1' },
            { shape: 'circle', color: 'sky', size: 2, label: '2' },
            { shape: 'circle', color: 'sky', size: 3, label: '3' },
            { shape: 'circle', color: 'sky', size: 4, label: '4' },
          ],
          showMysteryEnd: true,
          options: [
            'Lebih besar dari lingkaran ke-4',
            'Lebih kecil dari lingkaran ke-1',
            'Sama besar dengan lingkaran ke-2',
            'Berubah menjadi segitiga kecil',
          ],
          correctAnswer: 'Lebih besar dari lingkaran ke-4',
          hints: [
            'Arah polanya dari kiri ke kanan adalah semakin besar (membesar).',
            'Lingkaran ke-4 lebih besar daripada lingkaran ke-3.',
            'Maka lingkaran ke-5 harus lebih besar lagi dari lingkaran ke-4!',
          ],
          success: 'Benar! Pada pola membesar, gambar ke-5 harus lebih besar dari gambar ke-4.',
        },
        {
          idNum: 782,
          prompt: 'Terdapat 4 tabung acak: (A) sedang, (B) paling besar, (C) paling kecil, (D) besar. Bagaimana urutan pola MEMBESAR?',
          context: 'Contoh Soal 2.1 (Hal. 78)',
          caption: 'Susun A (sedang), B (paling besar), C (paling kecil), D (besar)',
          items: [
            { shape: 'cylinder', color: 'purple', size: 2, label: 'A' },
            { shape: 'cylinder', color: 'purple', size: 5, label: 'B' },
            { shape: 'cylinder', color: 'purple', size: 1, label: 'C' },
            { shape: 'cylinder', color: 'purple', size: 4, label: 'D' },
          ],
          options: ['C – A – D – B', 'B – D – A – C', 'A – C – D – B', 'C – D – A – B'],
          correctAnswer: 'C – A – D – B',
          hints: [
            'Pola membesar dimulai dari yang paling kecil, yaitu C.',
            'Setelah C (paling kecil), lanjut ke A (sedang), lalu D (besar).',
            'Yang paling besar (B) diletakkan paling kanan: C – A – D – B.',
          ],
          success: 'Cermat! Urutan membesar dari terkecil ke terbesar adalah C – A – D – B.',
        },
        {
          idNum: 792,
          prompt: 'Dengan 4 tabung yang sama: (A) sedang, (B) paling besar, (C) paling kecil, (D) besar. Bagaimana urutan pola MENGECIL?',
          context: 'Lanjutan Contoh Soal 2.1 (Hal. 79)',
          caption: 'Susun A (sedang), B (paling besar), C (paling kecil), D (besar)',
          items: [
            { shape: 'cylinder', color: 'purple', size: 2, label: 'A' },
            { shape: 'cylinder', color: 'purple', size: 5, label: 'B' },
            { shape: 'cylinder', color: 'purple', size: 1, label: 'C' },
            { shape: 'cylinder', color: 'purple', size: 4, label: 'D' },
          ],
          options: ['B – D – A – C', 'C – A – D – B', 'B – A – D – C', 'D – B – A – C'],
          correctAnswer: 'B – D – A – C',
          hints: [
            'Pola mengecil dimulai dari yang paling besar di kiri, yaitu B.',
            'Turun satu tingkat ke D (besar), lalu A (sedang).',
            'Akhiri dengan yang paling kecil (C): B – D – A – C.',
          ],
          success: 'Hebat! Urutan mengecil dari terbesar ke terkecil adalah B – D – A – C.',
        },
      ],
      3: [
        {
          idNum: 783,
          prompt: 'Pada pola mengecil 5 kubus (ukuran 5, 4, ..., 2, 1), ukuran kubus apakah yang cocok untuk posisi ke-3?',
          context: 'Tantangan Pola Ukuran (Hal. 77–79)',
          caption: 'Kubus terbesar (5), besar (4), [?], kecil (2), terkecil (1)',
          items: [
            { shape: 'cube', color: 'green', size: 5, label: '1' },
            { shape: 'cube', color: 'green', size: 4, label: '2' },
            { shape: 'cube', color: 'green', size: 2, label: '4' },
            { shape: 'cube', color: 'green', size: 1, label: '5' },
          ],
          options: [
            'Kubus sedang (lebih kecil dari ke-2, lebih besar dari ke-4)',
            'Kubus paling besar melebihi ke-1',
            'Kubus paling kecil di bawah ke-5',
            'Kubus sama besar dengan ke-1',
          ],
          correctAnswer: 'Kubus sedang (lebih kecil dari ke-2, lebih besar dari ke-4)',
          hints: [
            'Pola ini mengecil secara teratur dari kiri ke kanan.',
            'Posisi ke-3 berada tepat di antara ukuran 4 dan ukuran 2.',
            'Jadi ukurannya sedang: lebih kecil dari ke-2 dan lebih besar dari ke-4.',
          ],
          success: 'Tepat! Kubus posisi ke-3 berukuran sedang agar urutan mengecilnya tetap rapi.',
        },
        {
          idNum: 794,
          prompt: 'Manakah pernyataan yang PALING BENAR tentang perbedaan pola gambar membesar dan pola gambar mengecil?',
          context: 'Refleksi Mandiri Hal. 77–78',
          caption: 'Bandingkan susunan kiri ke kanan',
          items: [
            { shape: 'triangle', color: 'orange', size: 1, label: 'Kecil' },
            { shape: 'triangle', color: 'orange', size: 3, label: 'Sedang' },
            { shape: 'triangle', color: 'orange', size: 5, label: 'Besar' },
          ],
          options: [
            'Membesar disusun dari kecil ke besar, sedangkan mengecil dari besar ke kecil',
            'Membesar warnanya berubah, sedangkan mengecil bentuknya berubah',
            'Membesar selalu berbentuk kubus, sedangkan mengecil selalu segitiga',
            'Membesar dan mengecil tidak memiliki aturan urutan',
          ],
          correctAnswer: 'Membesar disusun dari kecil ke besar, sedangkan mengecil dari besar ke kecil',
          hints: [
            'Amati apa yang berubah pada gambar: ukurannya, bukan jenis bangunnya.',
            'Membesar artinya makin ke kanan makin besar (kecil -> besar).',
            'Mengecil artinya makin ke kanan makin kecil (besar -> kecil).',
          ],
          success: 'Luar biasa! Kamu memahami aturan utama pola gambar membesar dan mengecil.',
        },
      ],
    };

    const poolSize = sizeByDiff[difficulty];
    const filteredSize = poolSize.filter((q) => !excludeNumbers.includes(q.idNum));
    const chosen = seededPick(filteredSize.length > 0 ? filteredSize : poolSize, seed);

    return {
      id: `q-${lessonId}-${difficulty}-${seed}`,
      lessonId,
      difficulty,
      kind: 'pattern-choice',
      prompt: chosen.prompt,
      contextNote: chosen.context,
      targetNumber: chosen.idNum,
      patternVisual: {
        variant: 'size',
        caption: chosen.caption,
        items: chosen.items,
        showMysteryEnd: chosen.showMysteryEnd,
      },
      options: deterministicShuffle(chosen.options, seed + 47),
      correctAnswer: chosen.correctAnswer,
      hints: [
        { stepNumber: 1, title: 'Amati ukuran paling kiri', explanation: chosen.hints[0], focusPlace: 'all' },
        { stepNumber: 2, title: 'Ikuti perubahan ke arah kanan', explanation: chosen.hints[1], focusPlace: 'all' },
        { stepNumber: 3, title: 'Simpulkan jenis/urutan polanya', explanation: chosen.hints[2], focusPlace: 'all' },
      ],
      successExplanation: chosen.success,
    };
  }

  // Lesson 16: pola-bertambah-berkurang (Hal. 75, 79-83)
  if (difficulty === 3 && seed % 3 === 0) {
    // Ayo Berpikir Kritis Hal. 81: Kotak Oranye & Hijau
    return {
      id: `q-${lessonId}-${difficulty}-${seed}`,
      lessonId,
      difficulty,
      kind: 'critical-thinking',
      prompt:
        'Amati pola persegi oranye & hijau berikut! Pada Gambar ke-4 (ukuran 4×4), berapakah banyak kotak oranye dan kotak hijau?',
      contextNote: 'Ayo, Berpikir Kritis (Hal. 81 — Penalaran Kritis)',
      targetNumber: 9,
      patternVisual: {
        variant: 'grid-growth',
        caption: 'Gbr 1 (1 oranye, 0 hijau) · Gbr 2 (1 oranye, 3 hijau) · Gbr 3 (4 oranye, 5 hijau) · Gbr 4 = ?',
        gridStages: [
          { label: 'Gambar 1', size: 1, orangeCount: 1, greenCount: 0 },
          { label: 'Gambar 2', size: 2, orangeCount: 1, greenCount: 3 },
          { label: 'Gambar 3', size: 3, orangeCount: 4, greenCount: 5 },
        ],
      },
      options: [
        '9 kotak oranye dan 7 kotak hijau',
        '7 kotak oranye dan 9 kotak hijau',
        '6 kotak oranye dan 6 kotak hijau',
        '8 kotak oranye dan 8 kotak hijau',
      ],
      correctAnswer: '9 kotak oranye dan 7 kotak hijau',
      hints: [
        {
          stepNumber: 1,
          title: 'Hitung pola kotak hijau di tepi luar',
          explanation: 'Kotak hijau membentuk huruf L di pinggir: 0, 3, 5 -> setiap langkah bertambah +2, jadi Gambar 4 punya 5 + 2 = 7 kotak hijau.',
          focusPlace: 'all',
        },
        {
          stepNumber: 2,
          title: 'Hitung pola kotak oranye di bagian dalam',
          explanation: 'Pada Gambar 4 (4×4 = 16 kotak), sisanya adalah kotak oranye: 16 − 7 = 9 (persegi 3×3 di dalam)!',
          focusPlace: 'all',
        },
        {
          stepNumber: 3,
          title: 'Cocokkan total kotaknya',
          explanation: '9 kotak oranye + 7 kotak hijau = 16 kotak (persegi 4×4).',
          focusPlace: 'all',
        },
      ],
      successExplanation:
        'Brilian! Gambar ke-4 berukuran 4×4 (16 kotak) dengan 9 kotak oranye di dalam (3×3) dan 7 kotak hijau di tepi.',
    };
  }

  if (difficulty === 2 && seed % 4 === 3) {
    // Asesmen 2.1 Hal. 83: Kotak 2x2 warna biru (4 -> 3 -> 2 -> 1)
    return {
      id: `q-${lessonId}-${difficulty}-${seed}`,
      lessonId,
      difficulty,
      kind: 'pattern-choice',
      prompt: 'Amati pola kotak berwarna biru pada Asesmen 2.1! Berapa bagian kotak biru yang seharusnya ada pada Kotak d?',
      contextNote: 'Asesmen 2.1 (Hal. 83)',
      targetNumber: 1,
      patternVisual: {
        variant: 'quadrant-boxes',
        caption: 'Kotak a (4 biru) -> Kotak b (3 biru) -> Kotak c (2 biru) -> Kotak d (?)',
        quadrants: [
          { label: 'Kotak a', filled: 4 },
          { label: 'Kotak b', filled: 3 },
          { label: 'Kotak c', filled: 2 },
          { label: 'Kotak d', filled: null },
        ],
      },
      options: [
        '1 bagian biru (berkurang 1 setiap kotak)',
        '2 bagian biru (tetap sama)',
        '3 bagian biru (bertambah 1)',
        '4 bagian biru (penuh kembali)',
      ],
      correctAnswer: '1 bagian biru (berkurang 1 setiap kotak)',
      hints: [
        {
          stepNumber: 1,
          title: 'Hitung bagian berwarna biru di setiap kotak',
          explanation: 'Kotak a = 4 biru, Kotak b = 3 biru, Kotak c = 2 biru.',
          focusPlace: 'all',
        },
        {
          stepNumber: 2,
          title: 'Temukan aturan selisihnya',
          explanation: '4 -> 3 -> 2 artinya setiap kotak berikutnya selalu berkurang 1 bagian biru (−1).',
          focusPlace: 'all',
        },
        {
          stepNumber: 3,
          title: 'Hitung bagian biru pada Kotak d',
          explanation: '2 − 1 = 1 bagian biru!',
          focusPlace: 'all',
        },
      ],
      successExplanation: 'Tepat! Pola Asesmen 2.1 berkurang 1 bagian biru tiap langkah (4 -> 3 -> 2 -> 1).',
    };
  }

  type QuantityQuestion = {
    answer: number;
    prompt: string;
    context: string;
    caption: string;
    icon: NonNullable<MathQuestion['patternVisual']>['groupIcon'];
    groups: Array<{ count: number | null; label: string }>;
    step1: string;
    step2: string;
    step3: string;
    success: string;
    allowInput?: boolean;
  };

  const qtyByDiff: Record<DifficultyLevel, QuantityQuestion[]> = {
    1: [
      {
        answer: 4,
        prompt: 'Amati kelompok krayon di Jembatan Ilmu! Jika Kelompok 4 ditambah krayon kuning, berapa banyak krayon di Kelompok 4?',
        context: 'Jembatan Ilmu Bab 2 (Hal. 75)',
        caption: 'Kelompok 1 (1), Kelompok 2 (2), Kelompok 3 (3), Kelompok 4 (?)',
        icon: 'crayon',
        groups: [
          { count: 1, label: 'Kel. 1' },
          { count: 2, label: 'Kel. 2' },
          { count: 3, label: 'Kel. 3' },
          { count: null, label: 'Kel. 4' },
        ],
        step1: 'Hitung krayon tiap kelompok: 1, 2, 3.',
        step2: 'Selisih setiap kelompok adalah bertambah +1 krayon.',
        step3: '3 + 1 = 4 krayon pada Kelompok 4.',
        success: 'Hebat! Polanya bertambah +1, jadi Kelompok 4 berisi 4 krayon.',
      },
      {
        answer: 6,
        prompt: 'Amati pola mobil oranye pada Aktivitas Mandiri 2.2! Berapa banyak mobil pada kelompok ke-3?',
        context: 'Aktivitas Mandiri 2.2 No. 2a (Hal. 79)',
        caption: 'Kelompok 1 (2 mobil), Kelompok 2 (4 mobil), Kelompok 3 (?)',
        icon: 'car',
        groups: [
          { count: 2, label: 'Kel. 1' },
          { count: 4, label: 'Kel. 2' },
          { count: null, label: 'Kel. 3' },
        ],
        step1: 'Hitung selisih dari Kelompok 1 ke Kelompok 2: 4 − 2 = 2.',
        step2: 'Artinya setiap kelompok bertambah +2 mobil.',
        step3: '4 + 2 = 6 mobil pada Kelompok 3!',
        success: 'Benar! Pola mobil bertambah +2 (2, 4, 6).',
        allowInput: true,
      },
      {
        answer: 9,
        prompt: 'Amati pola bus biru pada Aktivitas Mandiri 2.2! Berapa banyak bus pada kelompok ke-3?',
        context: 'Aktivitas Mandiri 2.2 No. 2b (Hal. 79)',
        caption: 'Kelompok 1 (3 bus), Kelompok 2 (6 bus), Kelompok 3 (?)',
        icon: 'bus',
        groups: [
          { count: 3, label: 'Kel. 1' },
          { count: 6, label: 'Kel. 2' },
          { count: null, label: 'Kel. 3' },
        ],
        step1: 'Hitung selisih dari 3 menjadi 6: 6 − 3 = 3.',
        step2: 'Artinya setiap langkah bertambah +3 bus.',
        step3: '6 + 3 = 9 bus pada Kelompok 3!',
        success: 'Tepat sekali! Pola bus biru bertambah +3 (3, 6, 9).',
        allowInput: true,
      },
      {
        answer: 14,
        prompt: 'Amati pola banyak topi pada Contoh Soal 2.2! Berapa banyak topi pada kelompok ke-5?',
        context: 'Contoh Soal 2.2 No. 1 (Hal. 80)',
        caption: '2, 5, 8, 11, ... (pola bertambah +3)',
        icon: 'hat',
        groups: [
          { count: 2, label: 'Kel. 1' },
          { count: 5, label: 'Kel. 2' },
          { count: 8, label: 'Kel. 3' },
          { count: 11, label: 'Kel. 4' },
          { count: null, label: 'Kel. 5' },
        ],
        step1: 'Cari selisih antar kelompok: 5 − 2 = 3, 8 − 5 = 3, 11 − 8 = 3.',
        step2: 'Aturan polanya selalu bertambah +3 topi.',
        step3: 'Tambahkan 3 pada kelompok ke-4: 11 + 3 = 14 topi!',
        success: 'Mantap! Karena selalu bertambah 3, kelompok ke-5 berisi 14 topi.',
        allowInput: true,
      },
      {
        answer: 3,
        prompt: 'Amati pola telur pada Contoh Soal 2.2! Berapa banyak telur pada kelompok ke-5?',
        context: 'Contoh Soal 2.2 No. 2 (Hal. 80–81)',
        caption: '15, 12, 9, 6, ... (pola berkurang −3)',
        icon: 'egg',
        groups: [
          { count: 15, label: 'Kel. 1' },
          { count: 12, label: 'Kel. 2' },
          { count: 9, label: 'Kel. 3' },
          { count: 6, label: 'Kel. 4' },
          { count: null, label: 'Kel. 5' },
        ],
        step1: 'Jumlah telur makin sedikit: 15, 12, 9, 6.',
        step2: 'Selisih pengurangannya tetap: 15 − 12 = 3 (berkurang −3).',
        step3: 'Kurangi 3 dari kelompok ke-4: 6 − 3 = 3 telur!',
        success: 'Cermat! Pola telur berkurang 3 tiap kelompok, jadi kelompok ke-5 berisi 3 telur.',
      },
    ],
    2: [
      {
        answer: 13,
        prompt: 'Amati pola jeruk pada Latihan 2.1 No. 2a! Berapa banyak jeruk pada kumpulan ke-5?',
        context: 'Latihan 2.1 No. 2a (Hal. 82)',
        caption: '1, 4, 7, 10, ... jeruk',
        icon: 'orange',
        groups: [
          { count: 1, label: '1' },
          { count: 4, label: '2' },
          { count: 7, label: '3' },
          { count: 10, label: '4' },
          { count: null, label: '5' },
        ],
        step1: 'Hitung selisih penambahan jeruk: 4 − 1 = 3 dan 7 − 4 = 3.',
        step2: 'Pola jeruk selalu bertambah +3 setiap kumpulan.',
        step3: '10 + 3 = 13 jeruk!',
        success: 'Hebat! Kumpulan ke-5 berisi 10 + 3 = 13 jeruk.',
        allowInput: true,
      },
      {
        answer: 7,
        prompt: 'Amati pola bola pada Latihan 2.1 No. 2b! Berapa banyak bola yang tepat untuk mengisi kotak kosong ke-2?',
        context: 'Latihan 2.1 No. 2b (Hal. 82)',
        caption: '3, [?], 11, 15 bola',
        icon: 'ball',
        groups: [
          { count: 3, label: '1' },
          { count: null, label: '2' },
          { count: 11, label: '3' },
          { count: 15, label: '4' },
        ],
        step1: 'Cek selisih dua kotak yang berdekatan di kanan: 15 − 11 = 4.',
        step2: 'Artinya pola bola selalu bertambah +4 setiap langkah.',
        step3: 'Tambahkan 4 pada kotak pertama: 3 + 4 = 7 bola (cek: 7 + 4 = 11)!',
        success: 'Pintar! Karena bertambah +4, kotak ke-2 berisi 7 bola (3, 7, 11, 15).',
        allowInput: true,
      },
      {
        answer: 10,
        prompt: 'Pada pola mangga Latihan 2.1 No. 3 ([?], 9, 8, [?]), berapa banyak mangga pada kotak PERTAMA?',
        context: 'Latihan 2.1 No. 3 (Hal. 82)',
        caption: '[?], 9, 8, [?] mangga (pola berkurang −1)',
        icon: 'mango',
        groups: [
          { count: null, label: 'Kotak 1' },
          { count: 9, label: 'Kotak 2' },
          { count: 8, label: 'Kotak 3' },
          { count: 7, label: 'Kotak 4' },
        ],
        step1: 'Dari Kotak 2 (9) ke Kotak 3 (8), jumlah mangga berkurang −1.',
        step2: 'Karena kotak ke-1 berada di SEBELAH KIRI 9, nilainya lebih banyak 1.',
        step3: '9 + 1 = 10 mangga (urutan lengkap: 10, 9, 8, 7)!',
        success: 'Tepat! Kotak pertama berisi 10 mangga sehingga polanya 10, 9, 8, 7.',
      },
      {
        answer: 12,
        prompt: 'Amati pola semangka (18, 16, 14, ...). Berapa banyak semangka pada kumpulan KE-4?',
        context: 'Latihan 2.1 No. 4 (Hal. 83)',
        caption: '(1) 18, (2) 16, (3) 14, (4) ?',
        icon: 'watermelon',
        groups: [
          { count: 18, label: '(1)' },
          { count: 16, label: '(2)' },
          { count: 14, label: '(3)' },
          { count: null, label: '(4)' },
        ],
        step1: 'Lihat selisihnya: 18 − 16 = 2 dan 16 − 14 = 2.',
        step2: 'Pola semangka berkurang −2 pada setiap kumpulan.',
        step3: 'Kumpulan ke-4 = 14 − 2 = 12 semangka!',
        success: 'Benar! Kumpulan ke-4 berisi 12 semangka.',
        allowInput: true,
      },
    ],
    3: [
      {
        answer: 10,
        prompt: 'Perhatikan pola semangka (18, 16, 14, ...). Berapakah banyak semangka pada kumpulan KELIMA?',
        context: 'Latihan 2.1 No. 4 (Hal. 83 — Langkah 2 Tahap)',
        caption: '(1) 18, (2) 16, (3) 14, (4) ..., (5) ?',
        icon: 'watermelon',
        groups: [
          { count: 18, label: '(1)' },
          { count: 16, label: '(2)' },
          { count: 14, label: '(3)' },
          { count: null, label: '(4)' },
          { count: null, label: '(5)' },
        ],
        step1: 'Aturan polanya berkurang −2 setiap langkah (18, 16, 14).',
        step2: 'Cari dulu kumpulan ke-4: 14 − 2 = 12 semangka.',
        step3: 'Lalu kurangi 2 lagi untuk kumpulan ke-5: 12 − 2 = 10 semangka!',
        success: 'Luar biasa! Kumpulan ke-4 = 12 dan kumpulan kelima = 10 semangka.',
        allowInput: true,
      },
      {
        answer: 16,
        prompt: 'Sebuah pola gambar jeruk dimulai dari 1, 4, 7, 10, ... Berapakah banyak jeruk pada kumpulan KE-6?',
        context: 'Pengembangan Latihan 2.1 No. 2a (Hal. 82)',
        caption: '1, 4, 7, 10, (5) ..., (6) ?',
        icon: 'orange',
        groups: [
          { count: 1, label: '(1)' },
          { count: 4, label: '(2)' },
          { count: 7, label: '(3)' },
          { count: 10, label: '(4)' },
          { count: null, label: '(5)' },
          { count: null, label: '(6)' },
        ],
        step1: 'Polanya selalu bertambah +3 jeruk.',
        step2: 'Kumpulan ke-5 adalah 10 + 3 = 13 jeruk.',
        step3: 'Kumpulan ke-6 adalah 13 + 3 = 16 jeruk!',
        success: 'Hebat! Kumpulan ke-5 = 13 dan kumpulan ke-6 = 16 jeruk.',
        allowInput: true,
      },
      {
        answer: 19,
        prompt: 'Pola bola bertambah tetap: 3, 7, 11, 15, ... Berapakah banyak bola pada kumpulan KE-5?',
        context: 'Pengembangan Latihan 2.1 No. 2b (Hal. 82)',
        caption: '3, 7, 11, 15, ?',
        icon: 'ball',
        groups: [
          { count: 3, label: '(1)' },
          { count: 7, label: '(2)' },
          { count: 11, label: '(3)' },
          { count: 15, label: '(4)' },
          { count: null, label: '(5)' },
        ],
        step1: 'Cek selisihnya: 7 − 3 = 4, 11 − 7 = 4, 15 − 11 = 4.',
        step2: 'Aturan polanya selalu bertambah +4 bola.',
        step3: '15 + 4 = 19 bola pada kumpulan ke-5!',
        success: 'Cermat sekali! Karena bertambah +4, kumpulan ke-5 berisi 19 bola.',
        allowInput: true,
      },
    ],
  };

  const poolQty = qtyByDiff[difficulty];
  const filteredQty = poolQty.filter((q) => !excludeNumbers.includes(q.answer));
  const chosenQty = seededPick(filteredQty.length > 0 ? filteredQty : poolQty, seed);
  const usePatternInput = Boolean(chosenQty.allowInput) && seed % 2 === 1;
  const qtyAnswerStr = formatLambangBilangan(chosenQty.answer);
  const qtyDistractors = new Set<string>([
    qtyAnswerStr,
    formatLambangBilangan(chosenQty.answer + 2),
    formatLambangBilangan(Math.max(1, chosenQty.answer - 2)),
    formatLambangBilangan(chosenQty.answer + 3),
    formatLambangBilangan(Math.max(1, chosenQty.answer - 1)),
  ]);

  return {
    id: `q-${lessonId}-${difficulty}-${seed}`,
    lessonId,
    difficulty,
    kind: usePatternInput ? 'pattern-number-input' : 'pattern-choice',
    prompt: chosenQty.prompt,
    contextNote: chosenQty.context,
    targetNumber: chosenQty.answer,
    patternVisual: {
      variant: 'quantity-groups',
      caption: chosenQty.caption,
      groupIcon: chosenQty.icon,
      groups: chosenQty.groups,
    },
    options: usePatternInput ? undefined : deterministicShuffle(Array.from(qtyDistractors).slice(0, 4), seed + 53),
    correctAnswer: qtyAnswerStr,
    acceptedAnswers: [String(chosenQty.answer), qtyAnswerStr],
    hints: [
      { stepNumber: 1, title: 'Hitung isi setiap kelompok', explanation: chosenQty.step1, focusPlace: 'all' },
      { stepNumber: 2, title: 'Tentukan selisih tetapnya', explanation: chosenQty.step2, focusPlace: 'all' },
      { stepNumber: 3, title: 'Hitung kelompok yang ditanyakan', explanation: chosenQty.step3, focusPlace: 'all' },
    ],
    successExplanation: chosenQty.success,
  };
}

export function generatePracticeSet(
  lessonId: LessonId,
  difficulty: DifficultyLevel,
  count: number,
  baseSeed: number,
): MathQuestion[] {
  const questions: MathQuestion[] = [];
  const usedNumbers: number[] = [];

  for (let i = 0; i < count; i++) {
    const q = generateQuestionForLesson(lessonId, difficulty, baseSeed + i * 3 + 1, usedNumbers);
    usedNumbers.push(q.targetNumber);
    questions.push(q);
  }
  return questions;
}

export function generateChapterQuiz(
  topicDifficulties: Record<LessonId, DifficultyLevel>,
  baseSeed: number,
  chapter: ChapterId = 'bab-1',
): MathQuestion[] {
  const lessonOrder: LessonId[] =
    chapter === 'bab-2'
      ? [
          'pola-warna-bentuk',
          'pola-membesar-mengecil',
          'pola-bertambah-berkurang',
          'pola-bilangan-membesar-mengecil',
          'pola-bilangan-genap-ganjil',
          'pola-warna-bentuk',
          'pola-membesar-mengecil',
          'pola-bertambah-berkurang',
          'pola-bilangan-membesar-mengecil',
          'pola-bilangan-genap-ganjil',
        ]
      : chapter === 'bab-3'
        ? [
            'penjumlahan-ratusan',
            'pengurangan-ratusan',
            'nilai-hilang-ratusan',
            'penjumlahan-ratusan',
            'pengurangan-ratusan',
            'nilai-hilang-ratusan',
          ]
        : [
            'kubus-nilai-tempat',
            'membaca-bilangan',
            'menulis-bilangan',
            'bentuk-panjang',
            'nilai-tempat-angka',
            'membandingkan-bilangan',
            'mengurutkan-bilangan',
            'penjumlahan-tanpa-menyimpan',
            'penjumlahan-menyimpan',
            'sifat-penjumlahan',
            'pengurangan-tanpa-meminjam',
            'pengurangan-meminjam',
            'kalimat-matematika-hilang',
          ];
  const questions: MathQuestion[] = [];
  const usedNumbers: number[] = [];

  for (let i = 0; i < lessonOrder.length; i++) {
    const lessonId = lessonOrder[i];
    const diff = topicDifficulties[lessonId] ?? 1;
    const q = generateQuestionForLesson(lessonId, diff, baseSeed + i * 5 + 2, usedNumbers);
    usedNumbers.push(q.targetNumber);
    questions.push(q);
  }
  return questions;
}

export function checkQuestionAnswer(question: MathQuestion, rawAnswer: string): boolean {
  const trimmed = rawAnswer.trim();
  if (!trimmed) return false;

  if (question.kind === 'order-sequence') {
    const normalizeSeq = (s: string) =>
      s
        .split(/[\s,;]+/)
        .map((part) => parseAngkaInput(part))
        .filter((n): n is number => n !== null);
    const userSeq = normalizeSeq(trimmed);
    const correctSeq = normalizeSeq(question.correctAnswer);
    if (userSeq.length !== correctSeq.length) return false;
    return userSeq.every((num, idx) => num === correctSeq[idx]);
  }

  if (
    question.kind === 'write-number-digits' ||
    question.kind === 'cube-count' ||
    question.kind === 'expanded-form-build' ||
    question.kind === 'place-value-digit' ||
    question.kind === 'addition-input' ||
    question.kind === 'subtraction-input' ||
    question.kind === 'missing-value-input' ||
    question.kind === 'pattern-number-input'
  ) {
    const parsedUser = parseAngkaInput(trimmed);
    const parsedCorrect = parseAngkaInput(question.correctAnswer);
    if (parsedUser !== null && parsedCorrect !== null) {
      return parsedUser === parsedCorrect;
    }
  }

  const normalizedUser = normalizeJawabanKata(trimmed);
  const normalizedCorrect = normalizeJawabanKata(question.correctAnswer);
  if (normalizedUser === normalizedCorrect) return true;

  if (question.acceptedAnswers) {
    return question.acceptedAnswers.some((acc) => normalizeJawabanKata(acc) === normalizedUser);
  }
  return false;
}
