import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DAILY_LEARNING_TIPS,
  getDailyLearningTip,
  getNextTipIndex,
} from './dailyTips';

test('DAILY_LEARNING_TIPS contains 26 complete Indonesian math tips', () => {
  assert.equal(DAILY_LEARNING_TIPS.length, 26);
  for (const tip of DAILY_LEARNING_TIPS) {
    assert.ok(tip.title.length > 5);
    assert.ok(tip.body.length > 20);
    assert.ok(tip.example.length > 5);
  }
});

test('getDailyLearningTip rotates across different visits and days deterministically', () => {
  const fixedDate = new Date('2026-11-30T08:00:00Z');
  const tipVisit0 = getDailyLearningTip(fixedDate, 0);
  const tipVisit1 = getDailyLearningTip(fixedDate, 1);
  assert.notEqual(tipVisit0.id, tipVisit1.id);

  const nextDay = new Date('2026-12-01T08:00:00Z');
  const tipNextDay = getDailyLearningTip(nextDay, 0);
  assert.notEqual(tipVisit0.id, tipNextDay.id);
});

test('getNextTipIndex wraps cleanly back to 0 at end of list', () => {
  assert.equal(getNextTipIndex(0, 8), 1);
  assert.equal(getNextTipIndex(7, 8), 0);
});
