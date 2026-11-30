import test from 'node:test';
import assert from 'node:assert/strict';
import { LESSONS, ORDERED_TEXTBOOK_PAGES } from './curriculum';

test('ORDERED_TEXTBOOK_PAGES arranges all 8 textbook pages strictly in order 4 through 11', () => {
  assert.equal(ORDERED_TEXTBOOK_PAGES.length, 8);
  const pageNumbers = ORDERED_TEXTBOOK_PAGES.map((p) => p.pageNumber);
  assert.deepEqual(pageNumbers, [4, 5, 6, 7, 8, 9, 10, 11]);
});

test('every textbook page includes an Indonesian explanation, 3 key points, demo numbers, and valid asset path', () => {
  const validLessonIds = new Set(LESSONS.map((l) => l.id));
  for (const page of ORDERED_TEXTBOOK_PAGES) {
    assert.ok(page.explanation.length > 40, `Page ${page.pageNumber} needs full explanation`);
    assert.equal(page.keyPoints.length, 3, `Page ${page.pageNumber} should have 3 key points`);
    assert.ok(page.demoNumbers.length >= 3, `Page ${page.pageNumber} should have demo numbers`);
    assert.ok(
      page.imagePath.startsWith('/assets/aistudio/'),
      `Page ${page.pageNumber} imagePath must point to local asset`,
    );
    assert.ok(validLessonIds.has(page.relatedLessonId), `Page ${page.pageNumber} must link to a valid lesson`);
  }
});
