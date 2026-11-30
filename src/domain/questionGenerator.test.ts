import test from 'node:test';
import assert from 'node:assert/strict';
import {
  checkQuestionAnswer,
  generateChapterQuiz,
  generatePracticeSet,
  generateQuestionForLesson,
} from './questionGenerator';
import type { DifficultyLevel, LessonId } from './types';

test('generates valid questions with 3 step-by-step hints across all lessons and difficulties', () => {
  const lessons: LessonId[] = [
    'kubus-nilai-tempat',
    'membaca-bilangan',
    'menulis-bilangan',
    'bentuk-panjang',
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
        assert.equal(q.options.length, 4);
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

test('practice set and chapter quiz produce distinct numbers without duplicates', () => {
  const practice = generatePracticeSet('membaca-bilangan', 2, 5, 11);
  assert.equal(practice.length, 5);
  const uniquePractice = new Set(practice.map((q) => q.targetNumber));
  assert.equal(uniquePractice.size, 5);

  const chapterQuiz = generateChapterQuiz(
    {
      'kubus-nilai-tempat': 2,
      'membaca-bilangan': 1,
      'menulis-bilangan': 2,
      'bentuk-panjang': 3,
    },
    42,
  );
  assert.equal(chapterQuiz.length, 8);
  assert.ok(chapterQuiz.some((q) => q.lessonId === 'kubus-nilai-tempat'));
  assert.ok(chapterQuiz.some((q) => q.lessonId === 'bentuk-panjang'));
});
