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

test('subject mock tests generate subject-specific questions for all 10 subjects', () => {
  subjects.forEach((subject) => {
    const result = generateMockQuestionSet(`${subject.name} subject test`, { sequence: 0, variantStart: 0 });
    assert.equal(result.total, 10);
    assert.equal(result.fullLength, false);
    assert.ok(result.questions.every((q) => q.subject === subject.name), `Mismatch in ${subject.name}`);
    result.questions.forEach((q) => {
      if (Array.isArray(q.options)) {
        assert.equal(new Set(q.options).size, q.options.length, `Duplicate options in ${q.id}`);
      }
    });
  });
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
