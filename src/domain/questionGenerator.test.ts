import test from 'node:test';
import assert from 'node:assert/strict';
import {
  checkQuestionAnswer,
  generateChapterQuiz,
  generatePracticeSet,
  generateQuestionForLesson,
} from './questionGenerator';
import type { DifficultyLevel, LessonId } from './types';

test('generates valid questions with 3 step-by-step hints across all 21 lessons and difficulties', () => {
  const lessons: LessonId[] = [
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
    'pola-warna-bentuk',
    'pola-membesar-mengecil',
    'pola-bertambah-berkurang',
    'pola-bilangan-membesar-mengecil',
    'pola-bilangan-genap-ganjil',
    'penjumlahan-ratusan',
    'pengurangan-ratusan',
    'nilai-hilang-ratusan',
  ];
  const difficulties: DifficultyLevel[] = [1, 2, 3];

  for (const lessonId of lessons) {
    for (const diff of difficulties) {
      const q = generateQuestionForLesson(lessonId, diff, 5);
      assert.equal(q.lessonId, lessonId);
      assert.equal(q.difficulty, diff);
      assert.equal(q.hints.length, 3, `Expected 3 hints for ${lessonId} L${diff}`);
      assert.ok(q.prompt.length > 10);
      assert.equal(checkQuestionAnswer(q, q.correctAnswer), true);
      if (q.options) {
        assert.ok(q.options.length >= 3 && q.options.length <= 4, `Unexpected option count for ${q.id}`);
        assert.ok(q.options.includes(q.correctAnswer), `Options must contain correctAnswer for ${q.id}`);
      }
    }
  }
});

test('write-number-digits accepts both formatted 1.000 and plain 1000', () => {
  const q = generateQuestionForLesson('menulis-bilangan', 3, 7);
  assert.equal(checkQuestionAnswer(q, String(q.targetNumber)), true);
  assert.equal(checkQuestionAnswer(q, q.correctAnswer), true);
  assert.equal(checkQuestionAnswer(q, '9999'), false);
});

test('membandingkan and mengurutkan generators validate textbook answers accurately', () => {
  const cmpQ = generateQuestionForLesson('membandingkan-bilangan', 1, 0);
  assert.equal(cmpQ.kind, 'compare-symbol');
  assert.equal(checkQuestionAnswer(cmpQ, cmpQ.correctAnswer), true);

  const ordQ = generateQuestionForLesson('mengurutkan-bilangan', 1, 0);
  assert.equal(ordQ.kind, 'order-sequence');
  assert.equal(checkQuestionAnswer(ordQ, '105, 113, 125'), true);
  assert.equal(checkQuestionAnswer(ordQ, '125, 113, 105'), false);
});

test('addition, subtraction, missing-value, Bab 2 number-pattern, and Bab 3 3-digit generators produce valid visuals and answers', () => {
  const addCarry = generateQuestionForLesson('penjumlahan-menyimpan', 1, 0);
  assert.equal(addCarry.additionVisual?.a, 34);
  assert.equal(addCarry.additionVisual?.b, 18);
  assert.equal(addCarry.additionVisual?.showCarryHint, true);
  assert.equal(checkQuestionAnswer(addCarry, '52'), true);

  const subNoBorrow = generateQuestionForLesson('pengurangan-tanpa-meminjam', 1, 0);
  assert.equal(subNoBorrow.subtractionVisual?.a, 48);
  assert.equal(subNoBorrow.subtractionVisual?.b, 15);
  assert.equal(checkQuestionAnswer(subNoBorrow, '33'), true);

  const subBorrow = generateQuestionForLesson('pengurangan-meminjam', 1, 1);
  assert.equal(subBorrow.kind, 'subtraction-input');
  assert.equal(subBorrow.subtractionVisual?.showBorrowHint, true);
  assert.equal(checkQuestionAnswer(subBorrow, String(subBorrow.targetNumber)), true);
  assert.equal(checkQuestionAnswer(subBorrow, '999'), false);

  const missingVal = generateQuestionForLesson('kalimat-matematika-hilang', 1, 0);
  assert.ok(missingVal.missingValueVisual, 'Missing value lesson must attach missingValueVisual');
  assert.equal(checkQuestionAnswer(missingVal, missingVal.correctAnswer), true);
  assert.equal(checkQuestionAnswer(missingVal, '999'), false);

  const patternNum = generateQuestionForLesson('pola-bilangan-membesar-mengecil', 1, 0);
  assert.equal(patternNum.patternVisual?.variant, 'number-sequence');
  assert.equal(checkQuestionAnswer(patternNum, '17'), true);

  const patternEvenOdd = generateQuestionForLesson('pola-bilangan-genap-ganjil', 1, 0);
  assert.equal(patternEvenOdd.patternVisual?.variant, 'number-sequence');
  assert.equal(checkQuestionAnswer(patternEvenOdd, '10'), true);

  const add3DoubleCarry = generateQuestionForLesson('penjumlahan-ratusan', 3, 0);
  assert.equal(add3DoubleCarry.additionVisual?.a, 294);
  assert.equal(add3DoubleCarry.additionVisual?.b, 327);
  assert.equal(add3DoubleCarry.additionVisual?.showCarryHint, true);
  assert.equal(checkQuestionAnswer(add3DoubleCarry, '621'), true);

  const sub3DoubleBorrow = generateQuestionForLesson('pengurangan-ratusan', 3, 0);
  assert.equal(sub3DoubleBorrow.subtractionVisual?.a, 512);
  assert.equal(sub3DoubleBorrow.subtractionVisual?.b, 387);
  assert.equal(sub3DoubleBorrow.subtractionVisual?.showBorrowHint, true);
  assert.equal(checkQuestionAnswer(sub3DoubleBorrow, '125'), true);

  const miss3 = generateQuestionForLesson('nilai-hilang-ratusan', 2, 0);
  assert.equal(miss3.missingValueVisual?.right, 187);
  assert.equal(miss3.missingValueVisual?.result, 112);
  assert.equal(checkQuestionAnswer(miss3, '299'), true);
});

test('practice set and chapter quizzes cover Bab 1 (13 Qs), Bab 2 (10 Qs), and Bab 3 (6 Qs)', () => {
  const practice = generatePracticeSet('membaca-bilangan', 2, 5, 11);
  assert.equal(practice.length, 5);
  const uniquePractice = new Set(practice.map((q) => q.targetNumber));
  assert.equal(uniquePractice.size, 5);

  const diffs: Record<LessonId, DifficultyLevel> = {
    'kubus-nilai-tempat': 2,
    'membaca-bilangan': 1,
    'menulis-bilangan': 2,
    'bentuk-panjang': 3,
    'nilai-tempat-angka': 2,
    'membandingkan-bilangan': 1,
    'mengurutkan-bilangan': 2,
    'penjumlahan-tanpa-menyimpan': 1,
    'penjumlahan-menyimpan': 2,
    'sifat-penjumlahan': 2,
    'pengurangan-tanpa-meminjam': 1,
    'pengurangan-meminjam': 1,
    'kalimat-matematika-hilang': 2,
    'pola-warna-bentuk': 1,
    'pola-membesar-mengecil': 2,
    'pola-bertambah-berkurang': 3,
    'pola-bilangan-membesar-mengecil': 1,
    'pola-bilangan-genap-ganjil': 2,
    'penjumlahan-ratusan': 3,
    'pengurangan-ratusan': 3,
    'nilai-hilang-ratusan': 2,
  };

  const bab1Quiz = generateChapterQuiz(diffs, 42, 'bab-1');
  assert.equal(bab1Quiz.length, 13);
  assert.ok(bab1Quiz.some((q) => q.lessonId === 'kalimat-matematika-hilang'));
  assert.ok(bab1Quiz.some((q) => q.lessonId === 'pengurangan-meminjam'));

  const bab2Quiz = generateChapterQuiz(diffs, 99, 'bab-2');
  assert.equal(bab2Quiz.length, 10);
  assert.ok(bab2Quiz.some((q) => q.lessonId === 'pola-warna-bentuk'));
  assert.ok(bab2Quiz.some((q) => q.lessonId === 'pola-bilangan-membesar-mengecil'));
  assert.ok(bab2Quiz.some((q) => q.lessonId === 'pola-bilangan-genap-ganjil'));

  const bab3Quiz = generateChapterQuiz(diffs, 77, 'bab-3');
  assert.equal(bab3Quiz.length, 6);
  assert.ok(bab3Quiz.some((q) => q.lessonId === 'penjumlahan-ratusan'));
  assert.ok(bab3Quiz.some((q) => q.lessonId === 'pengurangan-ratusan'));
  assert.ok(bab3Quiz.some((q) => q.lessonId === 'nilai-hilang-ratusan'));
});

