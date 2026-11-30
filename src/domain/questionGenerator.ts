import {
  bentukPanjang,
  formatLambangBilangan,
  normalizeJawabanKata,
  parseAngkaInput,
  terbilang,
  terbilangKapital,
  uraiNilaiTempat,
} from './numberWords';
import type { DifficultyLevel, LessonId, MathQuestion, StepHint } from './types';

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

  // Jebakan klasik lupa mengurangi puluhan setelah meminjam (misal 56-38 = 28) atau membalik 8-6 = 2 (22)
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
): MathQuestion[] {
  const lessonOrder: LessonId[] = [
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
    question.kind === 'subtraction-input'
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
