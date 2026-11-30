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

// Kumpulan angka yang diambil langsung dari buku (Tabel 1.1, Latihan 1.1, Aktivitas 1.2, Tabel 1.2, Aktivitas Mandiri 1.1)
const POOLS: Record<LessonId, NumberPoolByDifficulty> = {
  'kubus-nilai-tempat': {
    1: [125, 178, 234, 249, 323, 358, 421],
    2: [170, 250, 340, 470, 522, 667, 738],
    3: [109, 309, 507, 609, 707, 804, 1000],
  },
  'membaca-bilangan': {
    1: [125, 151, 233, 279, 344, 378, 489, 555],
    2: [114, 372, 411, 470, 513, 621, 780, 900],
    3: [109, 309, 507, 707, 801, 804, 989, 995, 1000],
  },
  'menulis-bilangan': {
    1: [194, 273, 286, 325, 338, 431, 441, 454],
    2: [170, 250, 314, 513, 555, 567, 681, 825],
    3: [109, 309, 507, 609, 707, 801, 939, 1000],
  },
  'bentuk-panjang': {
    1: [265, 325, 421, 548, 675, 738, 967],
    2: [170, 250, 470, 690, 780, 825, 939],
    3: [109, 309, 507, 609, 707, 803, 804, 873],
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

  // Lesson 4: bentuk-panjang (Smart MATIKA + critical thinking on level 3)
  if (difficulty === 3 && seed % 3 === 0) {
    // Pertanyaan berpikir kritis dari Hal. 11: apakah 300 + 300 + 70 + 5 sama dengan 600 + 70 + 5?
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
  ];
  const questions: MathQuestion[] = [];
  const usedNumbers: number[] = [];

  for (let i = 0; i < 8; i++) {
    const lessonId = lessonOrder[i % lessonOrder.length];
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

  if (question.kind === 'write-number-digits' || question.kind === 'cube-count' || question.kind === 'expanded-form-build') {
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
