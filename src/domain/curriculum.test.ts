import test from 'node:test';
import assert from 'node:assert/strict';
import { BADGES, LESSONS, ORDERED_TEXTBOOK_PAGES } from './curriculum';

test('ORDERED_TEXTBOOK_PAGES arranges all 20 textbook pages strictly in order 4 through 23', () => {
  assert.equal(ORDERED_TEXTBOOK_PAGES.length, 20);
  const pageNumbers = ORDERED_TEXTBOOK_PAGES.map((p) => p.pageNumber);
  assert.deepEqual(
    pageNumbers,
    Array.from({ length: 20 }, (_, i) => i + 4),
  );
});

test('LESSONS covers 7 sequential lessons and BADGES includes 10 achievements', () => {
  assert.equal(LESSONS.length, 7);
  assert.deepEqual(
    LESSONS.map((l) => l.order),
    [1, 2, 3, 4, 5, 6, 7],
  );
  assert.equal(BADGES.length, 10);
});

test('every textbook page includes an Indonesian explanation, 3 key points, demo numbers, and valid asset path', () => {
  const validLessonIds = new Set(LESSONS.map((l) => l.id));
  for (const page of ORDERED_TEXTBOOK_PAGES) {
    assert.ok(page.explanation.length > 40, `Page ${page.pageNumber} needs full explanation`);
    assert.equal(page.keyPoints.length, 3, `Page ${page.pageNumber} should have 3 key points`);
    assert.ok(page.demoNumbers.length >= 2, `Page ${page.pageNumber} should have demo numbers`);
    assert.ok(
      page.imagePath.startsWith('/assets/aistudio/'),
      `Page ${page.pageNumber} imagePath must point to local asset`,
    );
    assert.ok(validLessonIds.has(page.relatedLessonId), `Page ${page.pageNumber} must link to a valid lesson`);
  }
});
