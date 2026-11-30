import test from 'node:test';
import assert from 'node:assert/strict';
import { detectCelebrationEvent } from './celebration';

test('returns null when neither a new badge nor a 100% quiz score occurred', () => {
  const result = detectCelebrationEvent({
    previousBadgeIds: ['penghitung-kubus'],
    nextBadgeIds: ['penghitung-kubus'],
    quizScorePercent: 80,
    studentName: 'Nayra',
  });
  assert.equal(result, null);
});

test('triggers new-badge celebration when a new badge is unlocked', () => {
  const result = detectCelebrationEvent({
    previousBadgeIds: ['penghitung-kubus'],
    nextBadgeIds: ['penghitung-kubus', 'pembaca-hebat'],
    studentName: 'Nayra',
  });
  assert.ok(result);
  assert.equal(result.kind, 'new-badge');
  assert.equal(result.unlockedBadges.length, 1);
  assert.equal(result.unlockedBadges[0].id, 'pembaca-hebat');
  assert.match(result.message, /Nayra/);
});

test('triggers perfect-quiz celebration on 100% score without new badge', () => {
  const result = detectCelebrationEvent({
    previousBadgeIds: ['penghitung-kubus', 'juara-kuis'],
    nextBadgeIds: ['penghitung-kubus', 'juara-kuis'],
    quizScorePercent: 100,
    studentName: 'Nayra',
  });
  assert.ok(result);
  assert.equal(result.kind, 'perfect-quiz');
  assert.equal(result.unlockedBadges.length, 0);
});

test('triggers combined perfect-and-badge celebration when both happen together', () => {
  const result = detectCelebrationEvent({
    previousBadgeIds: ['penghitung-kubus'],
    nextBadgeIds: ['penghitung-kubus', 'juara-kuis'],
    quizScorePercent: 100,
    studentName: 'Nayra',
  });
  assert.ok(result);
  assert.equal(result.kind, 'perfect-and-badge');
  assert.equal(result.unlockedBadges.length, 1);
  assert.match(result.title, /100%/);
});
