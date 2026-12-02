import assert from 'node:assert/strict';
import { test } from 'node:test';
import { LESSONS, SUBJECTS } from './curriculum';
import { ENGLISH_LESSONS } from './english/curriculum';
import { CLUB_MISSIONS, CLUB_TOPICS } from './english/club';
import { IPAS_LESSONS } from './ipas/curriculum';

test('Bahasa Inggris is active and has its own lesson catalog', () => {
  const subject = SUBJECTS.find((item) => item.id === 'bahasa-inggris');
  assert.equal(subject?.available, true);
  assert.equal(subject?.lessonCount, ENGLISH_LESSONS.length);

  const otherIds = new Set([...LESSONS, ...IPAS_LESSONS].map((lesson) => lesson.id));
  const englishIds = ENGLISH_LESSONS.map((lesson) => lesson.id);
  assert.equal(new Set(englishIds).size, englishIds.length);
  assert.ok(englishIds.every((id) => !otherIds.has(id)));
});

test('English lessons progress from introductions to family conversations and activities at home', () => {
  const lessonIds = [
    'english-introductions',
    'english-favorite-activities',
    'english-my-family',
    'english-where-we-live',
    'english-family-clues',
    'english-family-origins',
    'english-family-count',
    'english-helping-at-home',
    'english-family-vlog',
    'english-what-are-you-doing',
    'english-rooms-around-the-house',
    'english-getting-ready-for-eid',
    'english-house-tour',
    'english-chore-chart',
    'english-getting-the-house-ready',
    'english-everyone-helps-at-home',
  ];
  assert.deepEqual(ENGLISH_LESSONS.slice(0, lessonIds.length).map(({ id }) => id), lessonIds);
});

test('phrase groups declare how they are laid out and carry the fields that layout needs', () => {
  for (const { phrases } of ENGLISH_LESSONS) {
    assert.ok(phrases.length > 0);
    for (const group of phrases) {
      assert.ok(group.entries.length > 0);
      for (const { english, indonesian } of group.entries) {
        assert.match(english, /\S/);
        assert.match(indonesian, /\S/);
      }
      if (group.kind === 'numbers') {
        assert.deepEqual(group.entries.map(({ indonesian }) => Number(indonesian)), group.entries.map((_, index) => index));
      }
      if (group.kind === 'contractions') {
        assert.ok(group.entries.every(({ expanded }) => expanded && !expanded.includes('→')));
      }
    }
  }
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

test('each lesson has one warm-up mission with two choices, a supported answer, and retry guidance', () => {
  assert.deepEqual(Object.keys(CLUB_MISSIONS).sort(), ENGLISH_LESSONS.map(({ id }) => id).sort());
  const missions = ENGLISH_LESSONS.map(({ id }) => CLUB_MISSIONS[id]);
  const topicIds = new Set(CLUB_TOPICS.map(({ id }) => id));
  const titles = missions.map((mission) => mission?.title);

  assert.equal(new Set(titles).size, titles.length);
  for (const position of [0, 1]) {
    assert.ok(missions.filter((mission) => mission && mission.choices[position] === mission.answer).length >= 4, 'answers should not always sit on the same choice');
  }
  for (const mission of missions) {
    assert.ok(mission);
    assert.ok(topicIds.has(mission.topic));
    for (const text of [mission.title, mission.prompt, mission.hint, mission.payoff]) assert.match(text, /\S/);
    assert.equal(mission.choices.length, 2);
    assert.equal(new Set(mission.choices).size, 2);
    assert.ok(mission.choices.includes(mission.answer));
  }
});

test('the home review includes a complete schedule, reading passage, and writing prompt', () => {
  const schedule = ENGLISH_LESSONS.find(({ id }) => id === 'english-chore-chart')?.quizReference;
  assert.ok(schedule?.kind === 'schedule');
  assert.ok(schedule.people.length > 0 && schedule.chores.length > 0);
  assert.equal(new Set(schedule.people).size, schedule.people.length);
  for (const { assignedTo } of schedule.chores) {
    assert.ok(assignedTo.length > 0 && assignedTo.every((person) => schedule.people.includes(person)));
  }

  const review = ENGLISH_LESSONS.find(({ id }) => id === 'english-everyone-helps-at-home');
  assert.ok(review?.quizReference?.kind === 'story');
  assert.ok(review.quizReference.paragraphs.length > 0);
  assert.match(review.writingPractice?.prompt ?? '', /\S/);
  assert.ok(review.writingPractice?.starters.length);
});

test('each English quiz question has a unique ID, distinct choices, a valid answer, and feedback', () => {
  const questionIds = ENGLISH_LESSONS.flatMap(({ quiz }) => quiz.map(({ id }) => id));
  assert.equal(new Set(questionIds).size, questionIds.length);

  for (const { quiz } of ENGLISH_LESSONS) {
    assert.ok(quiz.length > 0);
    for (const { prompt, options, correctAnswer, explanation } of quiz) {
      assert.match(prompt, /\S/);
      assert.ok(options.length >= 3);
      assert.equal(new Set(options).size, options.length);
      assert.ok(options.includes(correctAnswer));
      assert.match(explanation, /\S/);
    }
  }
});
