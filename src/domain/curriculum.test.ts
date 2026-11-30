import test from 'node:test';
import assert from 'node:assert/strict';
import { BADGES, LESSONS, ORDERED_TEXTBOOK_PAGES } from './curriculum';

test('ORDERED_TEXTBOOK_PAGES arranges all 36 textbook pages in order 4..23 and 40..55', () => {
  assert.equal(ORDERED_TEXTBOOK_PAGES.length, 36);
  const pageNumbers = ORDERED_TEXTBOOK_PAGES.map((p) => p.pageNumber);
  assert.deepEqual(pageNumbers, [
    ...Array.from({ length: 20 }, (_, i) => i + 4),
    ...Array.from({ length: 16 }, (_, i) => i + 40),
  ]);
});

test('LESSONS covers 12 sequential lessons with page ranges, update markers on 8..12, and 15 badges', () => {
  assert.equal(LESSONS.length, 12);
  assert.deepEqual(
    LESSONS.map((l) => l.order),
    Array.from({ length: 12 }, (_, i) => i + 1),
  );
  for (const lesson of LESSONS) {
    assert.ok(lesson.pageRangeLabel.startsWith('Hal. '), `${lesson.code} must have a pageRangeLabel`);
    if (lesson.order >= 8) {
      assert.equal(lesson.updateStatus?.label, 'Diperbarui', `${lesson.code} must be marked Diperbarui`);
      assert.ok((lesson.updateStatus?.note.length ?? 0) > 10, `${lesson.code} update marker needs note`);
    }
  }
  const page53 = ORDERED_TEXTBOOK_PAGES.find((p) => p.pageNumber === 53);
  assert.ok(page53?.keyPoints[0].includes('paling mudah'), 'Hal. 53 must reflect exact Berpikir Kritis prompt');
  assert.equal(BADGES.length, 15);
});

test('every textbook page includes an Indonesian explanation, 3 key points, demo numbers, and valid lesson link', () => {
  const validLessonIds = new Set(LESSONS.map((l) => l.id));
  for (const page of ORDERED_TEXTBOOK_PAGES) {
    assert.ok(page.explanation.length > 40, `Page ${page.pageNumber} needs full explanation`);
    assert.equal(page.keyPoints.length, 3, `Page ${page.pageNumber} should have 3 key points`);
    assert.ok(page.demoNumbers.length >= 2, `Page ${page.pageNumber} should have demo numbers`);
    if (page.imagePath !== undefined) {
      assert.ok(
        page.imagePath.startsWith('/assets/aistudio/'),
        `Page ${page.pageNumber} imagePath must point to local asset`,
      );
    } else if (page.demoNumbers.length >= 3) {
      assert.equal(
        page.demoNumbers[0] - page.demoNumbers[1],
        page.demoNumbers[2],
        `Page ${page.pageNumber} fallback equation must be valid subtraction`,
      );
    }
    assert.ok(validLessonIds.has(page.relatedLessonId), `Page ${page.pageNumber} must link to a valid lesson`);
  }

  const imagePaths = ORDERED_TEXTBOOK_PAGES.map((p) => p.imagePath).filter(
    (p): p is string => Boolean(p),
  );
  assert.equal(new Set(imagePaths).size, imagePaths.length, 'Every textbook photo must map to a unique page');
});

