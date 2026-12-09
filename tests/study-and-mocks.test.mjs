import test from 'node:test';
import assert from 'node:assert/strict';
import { noteKinds, pyqPdfUrl, resources, subjects } from '../src/data/study.js';
import { generateMockQuestionSet } from '../src/data/mockTests.js';

test('video library covers all 10 syllabus subjects with matching names', () => {
  const resourceSubjects = new Set(resources.map((item) => item.subject));
  assert.equal(resourceSubjects.size, subjects.length);
  subjects.forEach((subject) => {
    assert.ok(resourceSubjects.has(subject.name), `Missing video resources for ${subject.name}`);
  });
});

test('subject mock tests generate subject-specific PYQ-sourced questions for all 10 subjects', () => {
  subjects.forEach((subject) => {
    const result = generateMockQuestionSet(`${subject.name} subject test`, { sequence: 0, variantStart: 0, userSeed: 'learner-1' });
    assert.equal(result.total, 10);
    assert.equal(result.fullLength, false);
    assert.ok(result.questions.every((q) => q.subject === subject.name), `Mismatch in ${subject.name}`);
    assert.ok(result.questions.some((q) => String(q.source || '').includes('PYQ')), `Expected curated PYQ in ${subject.name}`);
    assert.equal(new Set(result.questions.map((q) => q.question)).size, 10, `Duplicate questions in ${subject.name}`);
    result.questions.forEach((q) => {
      if (Array.isArray(q.options)) {
        assert.equal(new Set(q.options).size, q.options.length, `Duplicate options in ${q.id}`);
      }
    });
  });
});

test('mock tests pull from shared PYQ bank while giving different users and attempts unique sets', () => {
  const userASet1 = generateMockQuestionSet('65-question practice simulation', { sequence: 0, variantStart: 0, userSeed: 'user-alpha' });
  const userBSet1 = generateMockQuestionSet('65-question practice simulation', { sequence: 0, variantStart: 0, userSeed: 'user-beta' });
  const userASet2 = generateMockQuestionSet('65-question practice simulation', { sequence: 1, variantStart: 65, userSeed: 'user-alpha' });

  assert.equal(userASet1.total, 65);
  assert.equal(userASet1.fullLength, true);
  assert.equal(new Set(userASet1.questions.map((q) => q.question)).size, 65);
  assert.ok(userASet1.questions.filter((q) => q.source === 'GATE ECE PYQ' || q.source === 'GATE GA PYQ').length >= 25);

  const promptsA1 = userASet1.questions.map((q) => q.question);
  const promptsB1 = userBSet1.questions.map((q) => q.question);
  const promptsA2 = userASet2.questions.map((q) => q.question);

  assert.notDeepEqual(promptsA1, promptsB1);
  assert.notDeepEqual(promptsA1, promptsA2);
});

test('pyqPdfUrl returns a direct PDF link instead of docs.google.com viewer', () => {
  const url = pyqPdfUrl('2026');
  assert.ok(url.endsWith('.pdf'));
  assert.ok(!url.includes('docs.google.com/viewer'));
});

test('concept notes label replaces misleading handwritten label', () => {
  const concept = noteKinds.find((kind) => kind.id === 'handwritten');
  assert.equal(concept?.label, 'Concept notes');
});
