import type {
  ActivityLogEntry,
  AdaptiveAdjustment,
  ChapterId,
  DifficultyLevel,
  LeaderboardEntry,
  LessonId,
  StudentProgressState,
  TopicPerformance,
} from './types';

export const DIFFICULTY_LABELS: Record<
  DifficultyLevel,
  { name: string; short: string; description: string }
> = {
  1: {
    name: 'Level 1 · Dasar',
    short: 'Dasar',
    description: 'Bilangan 3 angka reguler untuk membangun percaya diri.',
  },
  2: {
    name: 'Level 2 · Menengah',
    short: 'Menengah',
    description: 'Bilangan dengan belasan (11–19) dan angka 0 di satuan.',
  },
  3: {
    name: 'Level 3 · Tantangan',
    short: 'Tantangan',
    description: 'Angka 0 di tengah (seperti 309, 707), 1.000, dan berpikir kritis.',
  },
};

export function getStudentRankTitle(xp: number): {
  level: number;
  title: string;
  nextLevelXp: number;
  progressPercent: number;
} {
  const tiers = [
    { min: 0, max: 150, level: 1, title: 'Penjelajah Angka' },
    { min: 150, max: 350, level: 2, title: 'Sahabat Kubus Satuan' },
    { min: 350, max: 600, level: 3, title: 'Jagoan Ratusan' },
    { min: 600, max: 950, level: 4, title: 'Kapten Nilai Tempat' },
    { min: 950, max: 1500, level: 5, title: 'Master Bilangan 1.000' },
  ];

  for (const tier of tiers) {
    if (xp < tier.max) {
      const span = tier.max - tier.min;
      const pct = Math.min(100, Math.max(0, Math.round(((xp - tier.min) / span) * 100)));
      return {
        level: tier.level,
        title: tier.title,
        nextLevelXp: tier.max,
        progressPercent: pct,
      };
    }
  }

  return {
    level: 5,
    title: 'Master Bilangan 1.000',
    nextLevelXp: 1500,
    progressPercent: 100,
  };
}

/**
 * Mesin adaptif murni: menentukan apakah tingkat kesulitan naik, tetap, atau turun
 * berdasarkan performa terbaru siswa (runtunan benar/salah dan penggunaan petunjuk).
 */
export function evaluateAdaptiveDifficulty(
  topic: TopicPerformance,
  isCorrect: boolean,
  usedHint: boolean,
): { updatedTopic: TopicPerformance; adjustment: AdaptiveAdjustment } {
  const prevDiff = topic.difficulty;
  const nextAttempts = topic.attempts + 1;
  const nextCorrect = topic.correct + (isCorrect ? 1 : 0);
  const nextHints = topic.hintsUsed + (usedHint ? 1 : 0);

  // Jawaban benar tanpa petunjuk dihitung menuju promosi level
  const nextConsecutiveCorrect = isCorrect ? (usedHint ? topic.consecutiveCorrect : topic.consecutiveCorrect + 1) : 0;
  const nextConsecutiveWrong = isCorrect ? 0 : topic.consecutiveWrong + 1;

  let nextDiff: DifficultyLevel = prevDiff;
  let changed: AdaptiveAdjustment['changed'] = 'same';
  let reasonId = 'Tingkat kesulitan tetap sesuai kemampuan saat ini.';

  if (nextConsecutiveCorrect >= 3 && prevDiff < 3) {
    nextDiff = (prevDiff + 1) as DifficultyLevel;
    changed = 'up';
    reasonId = `Hebat! 3 jawaban benar berturut-turut tanpa bantuan. Tantangan naik ke ${DIFFICULTY_LABELS[nextDiff].short}!`;
  } else if (nextConsecutiveWrong >= 2 && prevDiff > 1) {
    nextDiff = (prevDiff - 1) as DifficultyLevel;
    changed = 'down';
    reasonId = `Ayo mantapkan dasarnya dulu! Soal disesuaikan ke tingkat ${DIFFICULTY_LABELS[nextDiff].short} dengan panduan lebih jelas.`;
  }

  const updatedTopic: TopicPerformance = {
    ...topic,
    difficulty: nextDiff,
    attempts: nextAttempts,
    correct: nextCorrect,
    consecutiveCorrect: changed === 'up' ? 0 : nextConsecutiveCorrect,
    consecutiveWrong: changed === 'down' ? 0 : nextConsecutiveWrong,
    hintsUsed: nextHints,
    lastPracticedAt: new Date().toISOString(),
  };

  return {
    updatedTopic,
    adjustment: {
      previousDifficulty: prevDiff,
      nextDifficulty: nextDiff,
      changed,
      reasonId,
    },
  };
}

export function calculateAnswerReward(
  difficulty: DifficultyLevel,
  isCorrect: boolean,
  usedHint: boolean,
  currentStreak: number,
): { xp: number; stars: number } {
  if (!isCorrect) {
    return { xp: 0, stars: 0 };
  }
  const baseXp = difficulty === 1 ? 15 : difficulty === 2 ? 22 : 30;
  const hintPenalty = usedHint ? 5 : 0;
  const streakBonus = currentStreak >= 3 ? 5 : 0;
  const xp = Math.max(10, baseXp - hintPenalty + streakBonus);
  const stars = usedHint ? 1 : difficulty === 3 ? 3 : 2;
  return { xp, stars };
}

export function calculateQuizSummaryReward(
  correctCount: number,
  totalCount: number,
  difficulty: DifficultyLevel,
): { scorePercent: number; starsEarned: number; xpEarned: number } {
  const safeTotal = Math.max(1, totalCount);
  const scorePercent = Math.round((correctCount / safeTotal) * 100);
  const starsEarned = scorePercent >= 90 ? 3 : scorePercent >= 70 ? 2 : scorePercent >= 40 ? 1 : 0;
  const multiplier = difficulty === 1 ? 1 : difficulty === 2 ? 1.25 : 1.5;
  const xpEarned = Math.round(correctCount * 20 * multiplier + (scorePercent === 100 ? 40 : 0));
  return { scorePercent, starsEarned, xpEarned };
}

export function getLocalDateKey(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function applyQuizRecordsToTopics(
  topics: Record<LessonId, TopicPerformance>,
  records: Array<{ lessonId: LessonId; isCorrect: boolean; usedHint: boolean }>,
  target: LessonId | ChapterId,
  scorePercent: number,
): Record<LessonId, TopicPerformance> {
  const nextTopics: Record<LessonId, TopicPerformance> = { ...topics };
  for (const rec of records) {
    const current = nextTopics[rec.lessonId];
    if (!current) continue;
    const { updatedTopic } = evaluateAdaptiveDifficulty(current, rec.isCorrect, rec.usedHint);
    nextTopics[rec.lessonId] = updatedTopic;
  }

  if (target !== 'bab-1' && target !== 'bab-2' && target !== 'bab-3' && nextTopics[target]) {
    nextTopics[target] = {
      ...nextTopics[target],
      bestQuizScore: Math.max(nextTopics[target].bestQuizScore, scorePercent),
      lastPracticedAt: new Date().toISOString(),
    };
  }

  return nextTopics;
}

export function computeUnlockedBadges(state: StudentProgressState): string[] {
  const unlocked = new Set<string>(state.unlockedBadgeIds);

  if (state.topics['kubus-nilai-tempat'].lessonsCompleted >= 1) {
    unlocked.add('penghitung-kubus');
  }
  if (state.topics['membaca-bilangan'].lessonsCompleted >= 1) {
    unlocked.add('pembaca-hebat');
  }
  if (state.topics['menulis-bilangan'].lessonsCompleted >= 1) {
    unlocked.add('penulis-cermat');
  }
  if (state.topics['bentuk-panjang'].lessonsCompleted >= 1) {
    unlocked.add('ahli-bentuk-panjang');
  }
  if (state.topics['nilai-tempat-angka']?.lessonsCompleted >= 1) {
    unlocked.add('ahli-nilai-tempat');
  }
  if (state.topics['membandingkan-bilangan']?.lessonsCompleted >= 1) {
    unlocked.add('jago-bandingkan');
  }
  if (state.topics['mengurutkan-bilangan']?.lessonsCompleted >= 1) {
    unlocked.add('pengurut-andal');
  }
  if (state.topics['penjumlahan-tanpa-menyimpan']?.lessonsCompleted >= 1) {
    unlocked.add('penjumlah-rapi');
  }
  if (state.topics['penjumlahan-menyimpan']?.lessonsCompleted >= 1) {
    unlocked.add('ahli-menyimpan');
  }
  if (state.topics['sifat-penjumlahan']?.lessonsCompleted >= 1) {
    unlocked.add('master-sifat-hitung');
  }
  if (state.topics['pengurangan-tanpa-meminjam']?.lessonsCompleted >= 1) {
    unlocked.add('pengurang-cermat');
  }
  if (state.topics['pengurangan-meminjam']?.lessonsCompleted >= 1) {
    unlocked.add('ahli-meminjam');
  }
  if (state.topics['kalimat-matematika-hilang']?.lessonsCompleted >= 1) {
    unlocked.add('detektif-angka-hilang');
  }
  if (state.topics['pola-warna-bentuk']?.lessonsCompleted >= 1) {
    unlocked.add('seniman-pola-warna');
  }
  if (state.topics['pola-membesar-mengecil']?.lessonsCompleted >= 1) {
    unlocked.add('ahli-ukuran-pola');
  }
  if (state.topics['pola-bertambah-berkurang']?.lessonsCompleted >= 1) {
    unlocked.add('jagoan-pola-jumlah');
  }
  if (state.topics['pola-bilangan-membesar-mengecil']?.lessonsCompleted >= 1) {
    unlocked.add('master-pola-bilangan');
  }
  if (state.topics['pola-bilangan-genap-ganjil']?.lessonsCompleted >= 1) {
    unlocked.add('jagoan-genap-ganjil');
  }
  if (state.topics['penjumlahan-ratusan']?.lessonsCompleted >= 1) {
    unlocked.add('penjumlah-ratusan');
  }
  if (state.topics['pengurangan-ratusan']?.lessonsCompleted >= 1) {
    unlocked.add('pengurang-ratusan');
  }
  if (state.topics['nilai-hilang-ratusan']?.lessonsCompleted >= 1) {
    unlocked.add('detektif-ratusan');
  }
  if (state.bestStreak >= 5 || state.currentStreak >= 5) {
    unlocked.add('runtunan-api');
  }

  const anyHighQuiz =
    Object.values(state.topics).some((t) => t.bestQuizScore >= 80) ||
    state.activityLog.some((a) => a.type === 'kuis' && a.scorePercent >= 80);
  if (anyHighQuiz) {
    unlocked.add('juara-kuis');
  }

  const reachedChallenge = Object.values(state.topics).some((t) => t.difficulty === 3);
  if (reachedChallenge) {
    unlocked.add('master-seribu');
  }

  return Array.from(unlocked);
}

export function getTopicMasteryPercent(topic: TopicPerformance): number {
  if (topic.attempts === 0 && topic.bestQuizScore === 0) return 0;
  const practiceAccuracy = topic.attempts > 0 ? (topic.correct / topic.attempts) * 100 : 0;
  const completionBoost = topic.lessonsCompleted > 0 ? 20 : 0;
  const quizWeight = topic.bestQuizScore > 0 ? topic.bestQuizScore * 0.45 : practiceAccuracy * 0.45;
  const raw = practiceAccuracy * 0.4 + quizWeight + completionBoost;
  return Math.min(100, Math.round(raw));
}

export function getOverallMastery(state: StudentProgressState): {
  overallMasteryPercent: number;
  totalAttempts: number;
  totalCorrect: number;
  accuracyPercent: number;
  completedLessonsCount: number;
} {
  const topics = Object.values(state.topics);
  const totalAttempts = topics.reduce((sum, t) => sum + t.attempts, 0);
  const totalCorrect = topics.reduce((sum, t) => sum + t.correct, 0);
  const accuracyPercent = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
  const completedLessonsCount = topics.filter((t) => t.lessonsCompleted > 0).length;
  const overallMasteryPercent = Math.round(
    topics.reduce((sum, t) => sum + getTopicMasteryPercent(t), 0) / topics.length,
  );

  return {
    overallMasteryPercent,
    totalAttempts,
    totalCorrect,
    accuracyPercent,
    completedLessonsCount,
  };
}

export const CLASSMATE_LEADERBOARD: LeaderboardEntry[] = [
  {
    id: 'dayu',
    name: 'Dayu Lestari',
    className: 'Kelas 3A',
    avatarColor: 'emerald',
    xp: 640,
    weeklyXp: 245,
    stars: 42,
    streak: 7,
  },
  {
    id: 'amir',
    name: 'Amir Pratama',
    className: 'Kelas 3A',
    avatarColor: 'amber',
    xp: 510,
    weeklyXp: 190,
    stars: 35,
    streak: 5,
  },
  {
    id: 'siti',
    name: 'Siti Rahma',
    className: 'Kelas 3B',
    avatarColor: 'indigo',
    xp: 430,
    weeklyXp: 165,
    stars: 30,
    streak: 4,
  },
  {
    id: 'beni',
    name: 'Beni Wijaya',
    className: 'Kelas 3A',
    avatarColor: 'rose',
    xp: 315,
    weeklyXp: 120,
    stars: 22,
    streak: 3,
  },
  {
    id: 'lani',
    name: 'Lani Kartika',
    className: 'Kelas 3B',
    avatarColor: 'sky',
    xp: 220,
    weeklyXp: 95,
    stars: 16,
    streak: 2,
  },
  {
    id: 'edo',
    name: 'Edo Saputra',
    className: 'Kelas 3A',
    avatarColor: 'emerald',
    xp: 145,
    weeklyXp: 65,
    stars: 11,
    streak: 1,
  },
];

export function buildRankedLeaderboard(
  state: StudentProgressState,
  timeframe: 'weekly' | 'all-time',
): LeaderboardEntry[] {
  const userEntry: LeaderboardEntry = {
    id: 'current-student',
    name: state.profile.name,
    className: state.profile.className,
    avatarColor: state.profile.avatarColor,
    xp: state.xp,
    weeklyXp: state.weeklyXp,
    stars: state.stars,
    streak: state.bestStreak,
    isCurrentUser: true,
  };

  const combined = [...CLASSMATE_LEADERBOARD, userEntry];
  return combined.sort((a, b) => {
    const scoreA = timeframe === 'weekly' ? a.weeklyXp : a.xp;
    const scoreB = timeframe === 'weekly' ? b.weeklyXp : b.xp;
    if (scoreB !== scoreA) return scoreB - scoreA;
    return b.stars - a.stars;
  });
}

export function createInitialProgressState(): StudentProgressState {
  const initial: StudentProgressState = {
    profile: {
      name: 'Nayra',
      className: 'Kelas 3A',
      avatarColor: 'sky',
      dailyGoalQuestions: 10,
    },
    xp: 0,
    weeklyXp: 0,
    stars: 0,
    currentStreak: 0,
    bestStreak: 0,
    todayQuestionsSolved: 0,
    lastActiveDate: getLocalDateKey(),
    unlockedBadgeIds: [],
    topics: {
      'kubus-nilai-tempat': {
        lessonId: 'kubus-nilai-tempat',
        difficulty: 1,
        attempts: 0,
        correct: 0,
        consecutiveCorrect: 0,
        consecutiveWrong: 0,
        hintsUsed: 0,
        lessonsCompleted: 0,
        bestQuizScore: 0,
        lastPracticedAt: null,
      },
      'membaca-bilangan': {
        lessonId: 'membaca-bilangan',
        difficulty: 1,
        attempts: 0,
        correct: 0,
        consecutiveCorrect: 0,
        consecutiveWrong: 0,
        hintsUsed: 0,
        lessonsCompleted: 0,
        bestQuizScore: 0,
        lastPracticedAt: null,
      },
      'menulis-bilangan': {
        lessonId: 'menulis-bilangan',
        difficulty: 1,
        attempts: 0,
        correct: 0,
        consecutiveCorrect: 0,
        consecutiveWrong: 0,
        hintsUsed: 0,
        lessonsCompleted: 0,
        bestQuizScore: 0,
        lastPracticedAt: null,
      },
      'bentuk-panjang': {
        lessonId: 'bentuk-panjang',
        difficulty: 1,
        attempts: 0,
        correct: 0,
        consecutiveCorrect: 0,
        consecutiveWrong: 0,
        hintsUsed: 0,
        lessonsCompleted: 0,
        bestQuizScore: 0,
        lastPracticedAt: null,
      },
      'nilai-tempat-angka': {
        lessonId: 'nilai-tempat-angka',
        difficulty: 1,
        attempts: 0,
        correct: 0,
        consecutiveCorrect: 0,
        consecutiveWrong: 0,
        hintsUsed: 0,
        lessonsCompleted: 0,
        bestQuizScore: 0,
        lastPracticedAt: null,
      },
      'membandingkan-bilangan': {
        lessonId: 'membandingkan-bilangan',
        difficulty: 1,
        attempts: 0,
        correct: 0,
        consecutiveCorrect: 0,
        consecutiveWrong: 0,
        hintsUsed: 0,
        lessonsCompleted: 0,
        bestQuizScore: 0,
        lastPracticedAt: null,
      },
      'mengurutkan-bilangan': {
        lessonId: 'mengurutkan-bilangan',
        difficulty: 1,
        attempts: 0,
        correct: 0,
        consecutiveCorrect: 0,
        consecutiveWrong: 0,
        hintsUsed: 0,
        lessonsCompleted: 0,
        bestQuizScore: 0,
        lastPracticedAt: null,
      },
      'penjumlahan-tanpa-menyimpan': {
        lessonId: 'penjumlahan-tanpa-menyimpan',
        difficulty: 1,
        attempts: 0,
        correct: 0,
        consecutiveCorrect: 0,
        consecutiveWrong: 0,
        hintsUsed: 0,
        lessonsCompleted: 0,
        bestQuizScore: 0,
        lastPracticedAt: null,
      },
      'penjumlahan-menyimpan': {
        lessonId: 'penjumlahan-menyimpan',
        difficulty: 1,
        attempts: 0,
        correct: 0,
        consecutiveCorrect: 0,
        consecutiveWrong: 0,
        hintsUsed: 0,
        lessonsCompleted: 0,
        bestQuizScore: 0,
        lastPracticedAt: null,
      },
      'sifat-penjumlahan': {
        lessonId: 'sifat-penjumlahan',
        difficulty: 1,
        attempts: 0,
        correct: 0,
        consecutiveCorrect: 0,
        consecutiveWrong: 0,
        hintsUsed: 0,
        lessonsCompleted: 0,
        bestQuizScore: 0,
        lastPracticedAt: null,
      },
      'pengurangan-tanpa-meminjam': {
        lessonId: 'pengurangan-tanpa-meminjam',
        difficulty: 1,
        attempts: 0,
        correct: 0,
        consecutiveCorrect: 0,
        consecutiveWrong: 0,
        hintsUsed: 0,
        lessonsCompleted: 0,
        bestQuizScore: 0,
        lastPracticedAt: null,
      },
      'pengurangan-meminjam': {
        lessonId: 'pengurangan-meminjam',
        difficulty: 1,
        attempts: 0,
        correct: 0,
        consecutiveCorrect: 0,
        consecutiveWrong: 0,
        hintsUsed: 0,
        lessonsCompleted: 0,
        bestQuizScore: 0,
        lastPracticedAt: null,
      },
      'kalimat-matematika-hilang': {
        lessonId: 'kalimat-matematika-hilang',
        difficulty: 1,
        attempts: 0,
        correct: 0,
        consecutiveCorrect: 0,
        consecutiveWrong: 0,
        hintsUsed: 0,
        lessonsCompleted: 0,
        bestQuizScore: 0,
        lastPracticedAt: null,
      },
      'pola-warna-bentuk': {
        lessonId: 'pola-warna-bentuk',
        difficulty: 1,
        attempts: 0,
        correct: 0,
        consecutiveCorrect: 0,
        consecutiveWrong: 0,
        hintsUsed: 0,
        lessonsCompleted: 0,
        bestQuizScore: 0,
        lastPracticedAt: null,
      },
      'pola-membesar-mengecil': {
        lessonId: 'pola-membesar-mengecil',
        difficulty: 1,
        attempts: 0,
        correct: 0,
        consecutiveCorrect: 0,
        consecutiveWrong: 0,
        hintsUsed: 0,
        lessonsCompleted: 0,
        bestQuizScore: 0,
        lastPracticedAt: null,
      },
      'pola-bertambah-berkurang': {
        lessonId: 'pola-bertambah-berkurang',
        difficulty: 1,
        attempts: 0,
        correct: 0,
        consecutiveCorrect: 0,
        consecutiveWrong: 0,
        hintsUsed: 0,
        lessonsCompleted: 0,
        bestQuizScore: 0,
        lastPracticedAt: null,
      },
      'pola-bilangan-membesar-mengecil': {
        lessonId: 'pola-bilangan-membesar-mengecil',
        difficulty: 1,
        attempts: 0,
        correct: 0,
        consecutiveCorrect: 0,
        consecutiveWrong: 0,
        hintsUsed: 0,
        lessonsCompleted: 0,
        bestQuizScore: 0,
        lastPracticedAt: null,
      },
      'pola-bilangan-genap-ganjil': {
        lessonId: 'pola-bilangan-genap-ganjil',
        difficulty: 1,
        attempts: 0,
        correct: 0,
        consecutiveCorrect: 0,
        consecutiveWrong: 0,
        hintsUsed: 0,
        lessonsCompleted: 0,
        bestQuizScore: 0,
        lastPracticedAt: null,
      },
      'penjumlahan-ratusan': {
        lessonId: 'penjumlahan-ratusan',
        difficulty: 1,
        attempts: 0,
        correct: 0,
        consecutiveCorrect: 0,
        consecutiveWrong: 0,
        hintsUsed: 0,
        lessonsCompleted: 0,
        bestQuizScore: 0,
        lastPracticedAt: null,
      },
      'pengurangan-ratusan': {
        lessonId: 'pengurangan-ratusan',
        difficulty: 1,
        attempts: 0,
        correct: 0,
        consecutiveCorrect: 0,
        consecutiveWrong: 0,
        hintsUsed: 0,
        lessonsCompleted: 0,
        bestQuizScore: 0,
        lastPracticedAt: null,
      },
      'nilai-hilang-ratusan': {
        lessonId: 'nilai-hilang-ratusan',
        difficulty: 1,
        attempts: 0,
        correct: 0,
        consecutiveCorrect: 0,
        consecutiveWrong: 0,
        hintsUsed: 0,
        lessonsCompleted: 0,
        bestQuizScore: 0,
        lastPracticedAt: null,
      },
    },
    activityLog: [],
  };

  initial.unlockedBadgeIds = computeUnlockedBadges(initial);
  return initial;
}

export function appendActivityLog(
  log: ActivityLogEntry[],
  entry: ActivityLogEntry,
): ActivityLogEntry[] {
  return [entry, ...log].slice(0, 20);
}
