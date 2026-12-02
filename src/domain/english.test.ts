import assert from 'node:assert/strict';
import { test } from 'node:test';
import { LESSONS, SUBJECTS } from './curriculum';
import { ENGLISH_LESSONS } from './english/curriculum';
import { IPAS_LESSONS } from './ipas/curriculum';

test('Bahasa Inggris is active and has its own lesson catalog', () => {
  const subject = SUBJECTS.find((item) => item.id === 'bahasa-inggris');
  assert.equal(subject?.available, true);
  assert.equal(subject?.lessonCount, ENGLISH_LESSONS.length);
  assert.ok(ENGLISH_LESSONS.length > 0);

  const otherIds = new Set([...LESSONS, ...IPAS_LESSONS].map((lesson) => lesson.id));
  const englishIds = ENGLISH_LESSONS.map((lesson) => lesson.id);
  assert.equal(new Set(englishIds).size, englishIds.length);
  assert.ok(englishIds.every((id) => !otherIds.has(id)));
});

test('the podcast dialogue has editable turns and examples for both roles', () => {
  for (const { dialogue } of ENGLISH_LESSONS) {
    const turnsWithBlanks = dialogue.filter((turn) => turn.blank);
    assert.deepEqual(new Set(turnsWithBlanks.map((turn) => turn.speaker)), new Set(['Host', 'Guest']));
    for (const { blank } of turnsWithBlanks) {
      assert.match(blank?.label ?? '', /\S/);
      assert.match(blank?.example ?? '', /\S/);
    }
  }
});

test('each English quiz question has distinct choices, a valid answer, and feedback', () => {
  for (const { quiz } of ENGLISH_LESSONS) {
    assert.ok(quiz.length > 0);
    assert.equal(new Set(quiz.map((question) => question.id)).size, quiz.length);
    for (const { options, correctAnswer, explanation } of quiz) {
      assert.ok(options.length >= 3);
      assert.equal(new Set(options).size, options.length);
      assert.ok(options.includes(correctAnswer));
      assert.match(explanation, /\S/);
    }
  }
});
