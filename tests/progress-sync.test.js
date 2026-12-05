import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveInitialProgress } from '../src/lib/progressSync.js';

test('restores cloud progress when it is newer than the account cache', () => {
  const cloud = { completedTopics: ['signals:Fourier Series'] };
  const result = resolveInitialProgress(
    { progress: cloud, updated_at: '2026-12-06T10:00:00.000Z' },
    { state: { completedTopics: [] }, updatedAt: '2026-12-06T09:00:00.000Z' },
    { state: {}, updatedAt: null },
  );

  assert.equal(result.source, 'cloud');
  assert.equal(result.shouldUpload, false);
  assert.deepEqual(result.state, cloud);
});

test('uploads a newer account cache instead of discarding offline changes', () => {
  const local = { completedTopics: ['signals:Fourier Series'] };
  const result = resolveInitialProgress(
    { progress: { completedTopics: [] }, updated_at: '2026-12-06T09:00:00.000Z' },
    { state: local, updatedAt: '2026-12-06T10:00:00.000Z' },
    { state: {}, updatedAt: null },
  );

  assert.equal(result.source, 'local');
  assert.equal(result.shouldUpload, true);
  assert.deepEqual(result.state, local);
});

test('copies existing guest progress into a new account', () => {
  const guest = { state: { studySessions: [{ minutes: 25 }] }, updatedAt: '2026-12-06T10:00:00.000Z' };
  const result = resolveInitialProgress(null, { state: {}, updatedAt: null }, guest, '2026-12-06T11:00:00.000Z');

  assert.equal(result.source, 'guest');
  assert.equal(result.shouldUpload, true);
  assert.equal(result.updatedAt, guest.updatedAt);
  assert.deepEqual(result.state, guest.state);
});

test('keeps an existing account cache when its cloud row is missing', () => {
  const local = { state: { completedSubjects: ['network'] }, updatedAt: '2026-12-06T10:00:00.000Z' };
  const result = resolveInitialProgress(null, local, { state: { completedSubjects: [] }, updatedAt: '2026-12-06T09:00:00.000Z' });

  assert.equal(result.source, 'local');
  assert.equal(result.shouldUpload, true);
  assert.deepEqual(result.state, local.state);
});
