import test from 'node:test';
import assert from 'node:assert/strict';
import {
  dayKey,
  formatElapsedTimer,
  getWeekStudyMinutes,
  recordAutoStudyMinutes,
} from '../src/lib/studyTime.js';

test('recordAutoStudyMinutes merges signed-in active minutes into today auto entry', () => {
  const initial = { studiedMinutes: 5, studySessions: [{ date: '2026-12-08', minutes: 5, subjectId: 'maths', topic: 'Calculus' }] };
  const afterOne = recordAutoStudyMinutes(initial, 1, '2026-12-08');
  const afterTwo = recordAutoStudyMinutes(afterOne, 3, '2026-12-08');

  assert.equal(afterTwo.studiedMinutes, 9);
  assert.deepEqual(afterTwo.studySessions, [
    { date: '2026-12-08', minutes: 5, subjectId: 'maths', topic: 'Calculus' },
    { date: '2026-12-08', minutes: 4, source: 'auto' },
  ]);
});

test('recordAutoStudyMinutes ignores non-positive or fractional sub-minute updates', () => {
  const initial = { studiedMinutes: 2, studySessions: [{ date: '2026-12-08', minutes: 2, source: 'auto' }] };
  assert.strictEqual(recordAutoStudyMinutes(initial, 0, '2026-12-08'), initial);
  assert.strictEqual(recordAutoStudyMinutes(initial, -3, '2026-12-08'), initial);
  assert.strictEqual(recordAutoStudyMinutes(initial, 0.9, '2026-12-08'), initial);
});

test('getWeekStudyMinutes sums Mon-Sun sessions for the current week only', () => {
  const tuesday = new Date(2026, 11, 8);
  const sessions = [
    { date: '2026-12-06', minutes: 90, source: 'auto' },
    { date: '2026-12-07', minutes: 12, source: 'auto' },
    { date: '2026-12-08', minutes: 18, source: 'auto' },
    { date: '2026-12-08', minutes: 25, subjectId: 'network' },
  ];
  assert.deepEqual(getWeekStudyMinutes(sessions, tuesday), [12, 43, 0, 0, 0, 0, 0]);
});

test('dayKey and formatElapsedTimer format dates and elapsed time cleanly', () => {
  assert.equal(dayKey(new Date(2026, 11, 8)), '2026-12-08');
  assert.equal(formatElapsedTimer(0), '00:00');
  assert.equal(formatElapsedTimer(65), '01:05');
  assert.equal(formatElapsedTimer(3665), '1:01:05');
});
