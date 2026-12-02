import assert from 'node:assert/strict';
import { test } from 'node:test';
import { LESSONS, SUBJECTS } from './curriculum';
import { IPAS_CHAPTERS, IPAS_LESSONS, matchesStageOrder } from './ipas/curriculum';
import { parseIpasProgress, recordIpasQuiz } from './ipas/progress';

const firstLesson = IPAS_LESSONS[0];

test('the available IPAS subject counts its lessons without adding them to Matematika', () => {
  const subject = SUBJECTS.find((item) => item.id === 'ipas');
  assert.equal(subject?.available, true);
  assert.equal(subject?.lessonCount, IPAS_LESSONS.length);
  const ids = IPAS_LESSONS.map((lesson) => lesson.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(IPAS_CHAPTERS.every((chapter) => chapter.id.startsWith('ipas-')));
  assert.ok(ids.every((id) => id.startsWith('ipas-') && !LESSONS.some((lesson) => lesson.id === id)));
});

test('every IPAS quiz has distinct choices and one valid answer with an explanation', () => {
  for (const lesson of IPAS_LESSONS) {
    assert.ok(lesson.quiz.length > 0 && lesson.pages.length > 0);
    for (const question of lesson.quiz) {
      assert.ok(question.choices.length >= 3 && question.choices.length <= 4);
      assert.equal(new Set(question.choices).size, question.choices.length);
      assert.match(question.choices[question.correctIndex], /\S/);
      assert.match(question.explanation, /\S/);
    }
  }
});

test('ordering accepts the life cycle in full and rejects wrong and incomplete orders', () => {
  for (const { activity } of IPAS_LESSONS) {
    if (activity.kind !== 'sequence') continue;
    const ids = activity.stages.map((stage) => stage.id);
    assert.ok(ids.length > 1);
    assert.equal(new Set(ids).size, ids.length);
    assert.equal(matchesStageOrder(activity.stages, ids), true);
    assert.equal(matchesStageOrder(activity.stages, [...ids].reverse()), false);
    assert.equal(matchesStageOrder(activity.stages, ids.slice(1)), false);
  }
});

test('classification examples have an existing category and retry feedback', () => {
  for (const { activity } of IPAS_LESSONS) {
    if (activity.kind !== 'classify') continue;
    assert.ok(activity.items.length > 0);
    for (const item of activity.items) {
      assert.match(activity.categories[item.category], /\S/);
      assert.match(item.hint, /\S/);
      assert.match(item.explanation, /\S/);
    }
  }
});

test('IPAS progress stores attempts and keeps the best score without modifying the input', () => {
  const initial = recordIpasQuiz({}, firstLesson.id, 2);
  const afterRetry = recordIpasQuiz(initial, firstLesson.id, 1);
  assert.deepEqual(initial[firstLesson.id], { attempts: 1, bestCorrect: 2 });
  assert.deepEqual(afterRetry[firstLesson.id], { attempts: 2, bestCorrect: 2 });
  const saved = recordIpasQuiz(afterRetry, firstLesson.id, 3);
  assert.deepEqual(parseIpasProgress(JSON.stringify(saved)), saved);
  assert.equal(recordIpasQuiz(saved, LESSONS[0].id, 1), saved);
  assert.equal(recordIpasQuiz(saved, firstLesson.id, firstLesson.quiz.length + 1), saved);
});

test('invalid and unrelated saved records are ignored while a real zero score is kept', () => {
  assert.deepEqual(parseIpasProgress('{'), {});
  assert.deepEqual(parseIpasProgress(JSON.stringify({
    [firstLesson.id]: { attempts: 1, bestCorrect: 0 },
    [IPAS_LESSONS[1].id]: { attempts: 0, bestCorrect: 1 },
    [LESSONS[0].id]: { attempts: 2, bestCorrect: 2 },
  })), { [firstLesson.id]: { attempts: 1, bestCorrect: 0 } });
});
