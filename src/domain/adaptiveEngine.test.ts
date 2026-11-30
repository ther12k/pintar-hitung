import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyQuizRecordsToTopics,
  buildRankedLeaderboard,
  calculateAnswerReward,
  calculateQuizSummaryReward,
  computeUnlockedBadges,
  createInitialProgressState,
  evaluateAdaptiveDifficulty,
  getLocalDateKey,
  getOverallMastery,
} from './adaptiveEngine';
import type { TopicPerformance } from './types';

function makeTopic(overrides: Partial<TopicPerformance> = {}): TopicPerformance {
  return {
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
    ...overrides,
  };
}

test('adaptive engine promotes difficulty after 3 consecutive unassisted correct answers', () => {
  let topic = makeTopic({ difficulty: 1 });
  let res = evaluateAdaptiveDifficulty(topic, true, false);
  assert.equal(res.adjustment.changed, 'same');
  assert.equal(res.updatedTopic.consecutiveCorrect, 1);

  res = evaluateAdaptiveDifficulty(res.updatedTopic, true, false);
  assert.equal(res.adjustment.changed, 'same');
  assert.equal(res.updatedTopic.consecutiveCorrect, 2);

  res = evaluateAdaptiveDifficulty(res.updatedTopic, true, false);
  assert.equal(res.adjustment.changed, 'up');
  assert.equal(res.updatedTopic.difficulty, 2);
  assert.equal(res.updatedTopic.consecutiveCorrect, 0);
});

test('adaptive engine does not promote when hints were used on the answer', () => {
  const topic = makeTopic({ difficulty: 1, consecutiveCorrect: 2 });
  const res = evaluateAdaptiveDifficulty(topic, true, true);
  assert.equal(res.adjustment.changed, 'same');
  assert.equal(res.updatedTopic.difficulty, 1);
  assert.equal(res.updatedTopic.hintsUsed, 1);
});

test('adaptive engine steps down difficulty after 2 consecutive wrong answers above level 1', () => {
  let topic = makeTopic({ difficulty: 3 });
  let res = evaluateAdaptiveDifficulty(topic, false, false);
  assert.equal(res.adjustment.changed, 'same');
  assert.equal(res.updatedTopic.consecutiveWrong, 1);

  res = evaluateAdaptiveDifficulty(res.updatedTopic, false, false);
  assert.equal(res.adjustment.changed, 'down');
  assert.equal(res.updatedTopic.difficulty, 2);
  assert.equal(res.updatedTopic.consecutiveWrong, 0);
});

test('reward and quiz summary calculators compute accurate XP and stars', () => {
  assert.deepEqual(calculateAnswerReward(1, false, false, 0), { xp: 0, stars: 0 });
  assert.deepEqual(calculateAnswerReward(2, true, false, 3), { xp: 27, stars: 2 });
  assert.deepEqual(calculateAnswerReward(3, true, true, 0), { xp: 25, stars: 1 });

  const perfectQuiz = calculateQuizSummaryReward(5, 5, 2);
  assert.equal(perfectQuiz.scorePercent, 100);
  assert.equal(perfectQuiz.starsEarned, 3);
  assert.equal(perfectQuiz.xpEarned, 165);
});

test('leaderboard ranks student dynamically based on live XP', () => {
  const state = createInitialProgressState();
  assert.equal(state.profile.name, 'Nayra');
  state.xp = 900;
  state.weeklyXp = 500;
  const rankedAll = buildRankedLeaderboard(state, 'all-time');
  assert.equal(rankedAll[0].isCurrentUser, true);
  assert.equal(rankedAll[0].name, 'Nayra');

  const rankedWeekly = buildRankedLeaderboard(state, 'weekly');
  assert.equal(rankedWeekly[0].isCurrentUser, true);
});

test('badge unlocks and overall mastery react to state updates', () => {
  const state = createInitialProgressState();
  assert.equal(state.xp, 0);
  assert.equal(Object.keys(state.topics).length, 21);
  assert.equal(state.topics['kubus-nilai-tempat'].lessonsCompleted, 0);
  assert.equal(getOverallMastery(state).completedLessonsCount, 0);

  state.bestStreak = 6;
  state.topics['bentuk-panjang'].difficulty = 3;
  state.topics['bentuk-panjang'].lessonsCompleted = 1;
  state.topics['bentuk-panjang'].attempts = 5;
  state.topics['bentuk-panjang'].correct = 5;
  state.topics['nilai-tempat-angka'].lessonsCompleted = 1;
  state.topics['membandingkan-bilangan'].lessonsCompleted = 1;
  state.topics['mengurutkan-bilangan'].lessonsCompleted = 1;
  state.topics['penjumlahan-tanpa-menyimpan'].lessonsCompleted = 1;
  state.topics['penjumlahan-menyimpan'].lessonsCompleted = 1;
  state.topics['sifat-penjumlahan'].lessonsCompleted = 1;
  state.topics['pengurangan-tanpa-meminjam'].lessonsCompleted = 1;
  state.topics['pengurangan-meminjam'].lessonsCompleted = 1;
  state.topics['kalimat-matematika-hilang'].lessonsCompleted = 1;
  state.topics['pola-warna-bentuk'].lessonsCompleted = 1;
  state.topics['pola-membesar-mengecil'].lessonsCompleted = 1;
  state.topics['pola-bertambah-berkurang'].lessonsCompleted = 1;
  state.topics['pola-bilangan-membesar-mengecil'].lessonsCompleted = 1;
  state.topics['pola-bilangan-genap-ganjil'].lessonsCompleted = 1;
  state.topics['penjumlahan-ratusan'].lessonsCompleted = 1;
  state.topics['pengurangan-ratusan'].lessonsCompleted = 1;
  state.topics['nilai-hilang-ratusan'].lessonsCompleted = 1;
  const badges = computeUnlockedBadges(state);
  assert.ok(badges.includes('runtunan-api'));
  assert.ok(badges.includes('master-seribu'));
  assert.ok(badges.includes('ahli-bentuk-panjang'));
  assert.ok(badges.includes('ahli-nilai-tempat'));
  assert.ok(badges.includes('jago-bandingkan'));
  assert.ok(badges.includes('pengurut-andal'));
  assert.ok(badges.includes('penjumlah-rapi'));
  assert.ok(badges.includes('ahli-menyimpan'));
  assert.ok(badges.includes('master-sifat-hitung'));
  assert.ok(badges.includes('pengurang-cermat'));
  assert.ok(badges.includes('ahli-meminjam'));
  assert.ok(badges.includes('detektif-angka-hilang'));
  assert.ok(badges.includes('seniman-pola-warna'));
  assert.ok(badges.includes('ahli-ukuran-pola'));
  assert.ok(badges.includes('jagoan-pola-jumlah'));
  assert.ok(badges.includes('master-pola-bilangan'));
  assert.ok(badges.includes('jagoan-genap-ganjil'));
  assert.ok(badges.includes('penjumlah-ratusan'));
  assert.ok(badges.includes('pengurang-ratusan'));
  assert.ok(badges.includes('detektif-ratusan'));

  const summary = getOverallMastery(state);
  assert.ok(summary.overallMasteryPercent > 0);
  assert.equal(summary.completedLessonsCount, 18);
});

test('applyQuizRecordsToTopics updates accuracy, adaptive difficulty, and bestQuizScore across Bab 1, Bab 2 & Bab 3', () => {
  const state = createInitialProgressState();
  const updated = applyQuizRecordsToTopics(
    state.topics,
    [
      { lessonId: 'pengurangan-tanpa-meminjam', isCorrect: true, usedHint: false },
      { lessonId: 'pengurangan-tanpa-meminjam', isCorrect: true, usedHint: false },
      { lessonId: 'pengurangan-tanpa-meminjam', isCorrect: true, usedHint: false },
    ],
    'pengurangan-tanpa-meminjam',
    100,
  );
  assert.equal(updated['pengurangan-tanpa-meminjam'].attempts, 3);
  assert.equal(updated['pengurangan-tanpa-meminjam'].correct, 3);
  assert.equal(updated['pengurangan-tanpa-meminjam'].difficulty, 2);
  assert.equal(updated['pengurangan-tanpa-meminjam'].bestQuizScore, 100);

  const afterBab2Quiz = applyQuizRecordsToTopics(
    updated,
    [
      { lessonId: 'pola-warna-bentuk', isCorrect: true, usedHint: false },
      { lessonId: 'pola-bilangan-membesar-mengecil', isCorrect: true, usedHint: false },
    ],
    'bab-2',
    100,
  );
  assert.equal(afterBab2Quiz['pola-warna-bentuk'].attempts, 1);
  assert.equal(afterBab2Quiz['pola-bilangan-membesar-mengecil'].correct, 1);

  const afterBab3Quiz = applyQuizRecordsToTopics(
    afterBab2Quiz,
    [
      { lessonId: 'penjumlahan-ratusan', isCorrect: true, usedHint: false },
      { lessonId: 'pengurangan-ratusan', isCorrect: true, usedHint: false },
      { lessonId: 'nilai-hilang-ratusan', isCorrect: true, usedHint: false },
    ],
    'bab-3',
    100,
  );
  assert.equal(afterBab3Quiz['penjumlahan-ratusan'].correct, 1);
  assert.equal(afterBab3Quiz['pengurangan-ratusan'].correct, 1);
  assert.equal(afterBab3Quiz['nilai-hilang-ratusan'].correct, 1);
  assert.equal(getLocalDateKey(new Date(2026, 10, 30)), '2026-11-30');
});

