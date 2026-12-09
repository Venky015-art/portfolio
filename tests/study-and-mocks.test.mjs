import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { formulaEntries } from '../src/data/formulas.js';
import { pyqPdfUrl, resources, subjects } from '../src/data/study.js';
import { generateMockQuestionSet, SUBJECT_TEST_SET_COUNT } from '../src/data/mockTests.js';
import { pyqQuestions } from '../src/data/pyqQuestions.js';

test('pyqQuestions provides at least 20 verified pure PYQs for all 10 subjects', () => {
  assert.equal(SUBJECT_TEST_SET_COUNT, 20);
  subjects.forEach((subject) => {
    const subjectPyqs = pyqQuestions.filter((item) => item.subject === subject.name);
    assert.ok(subjectPyqs.length >= 20, `Expected >= 20 verified PYQs for ${subject.name}, got ${subjectPyqs.length}`);
    subjectPyqs.forEach((item) => {
      assert.ok(item.source === 'GATE ECE PYQ' || item.source === 'GATE GA PYQ', `Unexpected source on ${item.id}: ${item.source}`);
    });
  });
});

test('video library covers all 10 syllabus subjects with matching names', () => {
  const resourceSubjects = new Set(resources.map((item) => item.subject));
  assert.equal(resourceSubjects.size, subjects.length);
  subjects.forEach((subject) => {
    assert.ok(resourceSubjects.has(subject.name), `Missing video resources for ${subject.name}`);
  });
});

test('subject mock tests generate 20 distinct pure-PYQ sets per subject and differ across users', () => {
  subjects.forEach((subject) => {
    const signatures = new Set();
    let set1Prompts = null;
    for (let setNumber = 1; setNumber <= SUBJECT_TEST_SET_COUNT; setNumber += 1) {
      const result = generateMockQuestionSet(`${subject.name} subject test`, {
        setNumber,
        userSeed: 'learner-1',
      });
      assert.equal(result.total, 10);
      assert.equal(result.fullLength, false);
      assert.equal(result.setNumber, setNumber);
      assert.equal(result.setCount, 20);
      assert.ok(result.questions.every((q) => q.subject === subject.name), `Subject mismatch in ${subject.name} Set ${setNumber}`);
      assert.ok(result.questions.every((q) => q.source === 'GATE ECE PYQ' || q.source === 'GATE GA PYQ'), `Non-PYQ question found in ${subject.name} Set ${setNumber}`);
      assert.equal(new Set(result.questions.map((q) => q.question)).size, 10, `Duplicate questions in ${subject.name} Set ${setNumber}`);
      result.questions.forEach((q) => {
        if (Array.isArray(q.options)) {
          assert.equal(new Set(q.options).size, q.options.length, `Duplicate options in ${q.id}`);
        }
      });
      const sig = result.questions.map((q) => q.question).sort().join('||');
      assert.ok(!signatures.has(sig), `Duplicate 10-question set found in ${subject.name} Set ${setNumber}`);
      signatures.add(sig);
      if (setNumber === 1) set1Prompts = new Set(result.questions.map((q) => q.question));
      if (setNumber === 2) {
        const overlap = result.questions.filter((q) => set1Prompts.has(q.question));
        assert.equal(overlap.length, 0, `Set 1 and Set 2 should not overlap in ${subject.name}`);
      }
    }

    const userASet1 = generateMockQuestionSet(`${subject.name} subject test`, { setNumber: 1, userSeed: 'user-alpha' });
    const userBSet1 = generateMockQuestionSet(`${subject.name} subject test`, { setNumber: 1, userSeed: 'user-beta' });
    assert.notDeepEqual(
      userASet1.questions.map((q) => q.question),
      userBSet1.questions.map((q) => q.question),
      `Expected distinct ordering/sets between concurrent users in ${subject.name}`,
    );
  });
});

test('mock tests pull 100% from shared PYQ bank while giving different users and attempts unique sets', () => {
  const userASet1 = generateMockQuestionSet('65-question practice simulation', { sequence: 0, userSeed: 'user-alpha' });
  const userBSet1 = generateMockQuestionSet('65-question practice simulation', { sequence: 0, userSeed: 'user-beta' });
  const userASet2 = generateMockQuestionSet('65-question practice simulation', { sequence: 1, userSeed: 'user-alpha' });

  assert.equal(userASet1.total, 65);
  assert.equal(userASet1.fullLength, true);
  assert.equal(new Set(userASet1.questions.map((q) => q.question)).size, 65);
  assert.equal(userASet1.questions.filter((q) => q.source === 'GATE ECE PYQ' || q.source === 'GATE GA PYQ').length, 65);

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

test('every syllabus subject has free learning resources and video links', () => {
  subjects.forEach((subject) => {
    const matches = resources.filter((item) => item.subject === subject.name);
    assert.ok(matches.length >= 1, `Expected at least 1 learning resource for ${subject.name}`);
  });
});

test('formulaEntries provides comprehensive GATE 2027 formulas across all 10 subjects without stale wording', () => {
  assert.ok(formulaEntries.length >= 140, `Expected comprehensive formula catalog, got ${formulaEntries.length}`);
  const ids = new Set();
  const subjectById = new Map(subjects.map((subject) => [subject.id, subject]));
  subjects.forEach((subject) => {
    const matches = formulaEntries.filter((item) => item.subjectId === subject.id);
    assert.ok(matches.length >= 10, `Expected >= 10 formulas for ${subject.name}, got ${matches.length}`);
    matches.forEach((item) => {
      assert.ok(!ids.has(item.id), `Duplicate formula id: ${item.id}`);
      ids.add(item.id);
      assert.equal(item.subject, subject.name, `Subject name mismatch on ${item.id}`);
      assert.ok(subjectById.get(item.subjectId)?.topics.includes(item.topic), `Topic "${item.topic}" not in syllabus topics for ${subject.name}`);
      assert.ok(item.label && item.expression && item.explanation && item.source, `Missing required formula fields on ${item.id}`);
    });
  });

  const studyToolsSource = fs.readFileSync(new URL('../src/components/StudyTools.jsx', import.meta.url), 'utf8');
  const formulasSource = fs.readFileSync(new URL('../src/data/formulas.js', import.meta.url), 'utf8');
  const appSource = fs.readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
  const landingSource = fs.readFileSync(new URL('../src/components/LandingPage.jsx', import.meta.url), 'utf8');
  const testEngineSource = fs.readFileSync(new URL('../src/components/TestEngine.jsx', import.meta.url), 'utf8');
  assert.equal(/pharma/i.test(studyToolsSource), false, 'Unexpected "pharma" text in StudyTools.jsx');
  assert.equal(/pharma/i.test(formulasSource), false, 'Unexpected "pharma" text in formulas.js');
  assert.equal(studyToolsSource.includes('FROM STUDY NOTES'), false, 'Stale FROM STUDY NOTES badge still present');
  assert.equal(/Study anywhere/i.test(appSource), false, 'Study anywhere offline card should be removed from Sidebar');
  assert.equal(appSource.includes("import('./components/TestEngine')"), true, 'App should lazy-load TestEngine');
  assert.equal(testEngineSource.includes('ScientificCalculator'), true, 'TestModal should wire ScientificCalculator');
  assert.equal(fs.existsSync(new URL('../src/data/notes.js', import.meta.url)), false, 'Unused legacy notes.js should stay removed');
  assert.equal(fs.existsSync(new URL('../public/icons/gate-ece-logo.png', import.meta.url)), true, 'Canva logo asset should exist in public/icons');
  assert.equal(appSource.includes('/icons/gate-ece-logo.png'), true, 'Sidebar should render the Canva logo asset');
  assert.equal(landingSource.includes('/icons/gate-ece-logo.png'), true, 'LandingPage should render the Canva logo asset');
});
