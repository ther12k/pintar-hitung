import test from 'node:test';
import assert from 'node:assert/strict';
import { BADGES, CHAPTERS, LESSONS, ORDERED_TEXTBOOK_PAGES } from './curriculum';

test('ORDERED_TEXTBOOK_PAGES arranges all 61 textbook pages in ascending order (4..23, 40..55, 58..59, 75..88, 101..109)', () => {
  assert.equal(ORDERED_TEXTBOOK_PAGES.length, 61);
  const pageNumbers = ORDERED_TEXTBOOK_PAGES.map((p) => p.pageNumber);
  assert.deepEqual(pageNumbers, [
    ...Array.from({ length: 20 }, (_, i) => i + 4),
    ...Array.from({ length: 16 }, (_, i) => i + 40),
    58,
    59,
    ...Array.from({ length: 14 }, (_, i) => i + 75),
    ...Array.from({ length: 9 }, (_, i) => i + 101),
  ]);

  const page58 = ORDERED_TEXTBOOK_PAGES.find((p) => p.pageNumber === 58);
  assert.equal(page58?.chapter, 'bab-1');
  assert.equal(page58?.imageRotation, -90, 'Hal. 58 landscape photo must be marked -90deg upright');

  const page101 = ORDERED_TEXTBOOK_PAGES.find((p) => p.pageNumber === 101);
  assert.equal(page101?.chapter, 'bab-3');
  assert.equal(page101?.imageRotation, -90, 'Hal. 101 sideways photo must be marked -90deg upright');

  const bab1Pages = ORDERED_TEXTBOOK_PAGES.filter((p) => p.chapter === 'bab-1');
  const bab2Pages = ORDERED_TEXTBOOK_PAGES.filter((p) => p.chapter === 'bab-2');
  const bab3Pages = ORDERED_TEXTBOOK_PAGES.filter((p) => p.chapter === 'bab-3');
  assert.equal(bab1Pages.length, 38);
  assert.equal(bab2Pages.length, 14);
  assert.equal(bab3Pages.length, 9);
});

test('LESSONS covers 21 sequential lessons across Bab 1 (13), Bab 2 (5) & Bab 3 (3), with update markers and 24 badges', () => {
  assert.equal(CHAPTERS.length, 3);
  assert.equal(LESSONS.length, 21);
  assert.deepEqual(
    LESSONS.map((l) => l.order),
    Array.from({ length: 21 }, (_, i) => i + 1),
  );
  const bab1Lessons = LESSONS.filter((l) => l.chapter === 'bab-1');
  const bab2Lessons = LESSONS.filter((l) => l.chapter === 'bab-2');
  const bab3Lessons = LESSONS.filter((l) => l.chapter === 'bab-3');
  assert.equal(bab1Lessons.length, 13);
  assert.equal(bab2Lessons.length, 5);
  assert.equal(bab3Lessons.length, 3);

  for (const lesson of LESSONS) {
    assert.ok(lesson.pageRangeLabel.startsWith('Hal. '), `${lesson.code} must have a pageRangeLabel`);
    if (lesson.order >= 8 && lesson.order <= 12) {
      assert.equal(lesson.updateStatus?.label, 'Diperbarui', `${lesson.code} must be marked Diperbarui`);
      assert.ok((lesson.updateStatus?.note.length ?? 0) > 10, `${lesson.code} update marker needs note`);
    }
    if (lesson.order >= 13) {
      assert.equal(lesson.updateStatus?.label, 'Materi Baru', `${lesson.code} must be marked Materi Baru`);
      assert.ok((lesson.updateStatus?.note.length ?? 0) > 10, `${lesson.code} new marker needs note`);
    }
  }
  const page53 = ORDERED_TEXTBOOK_PAGES.find((p) => p.pageNumber === 53);
  assert.ok(page53?.keyPoints[0].includes('paling mudah'), 'Hal. 53 must reflect exact Berpikir Kritis prompt');
  assert.equal(BADGES.length, 24);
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


