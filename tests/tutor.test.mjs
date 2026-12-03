import test from 'node:test';
import assert from 'node:assert/strict';
import tutor from '../netlify/functions/tutor.mjs';

const originalEnv = {
  apiKey: process.env.OPENAI_API_KEY,
  url: process.env.URL,
  model: process.env.OPENAI_MODEL,
  allowedOrigins: process.env.TUTOR_ALLOWED_ORIGINS,
  netlifyDev: process.env.NETLIFY_DEV,
};
const originalFetch = globalThis.fetch;

function request(body, origin = 'https://hub.example', method = 'POST') {
  return new Request('https://hub.example/api/tutor', {
    method,
    headers: { Origin: origin, 'Content-Type': 'application/json' },
    body: method === 'POST' ? JSON.stringify(body) : undefined,
  });
}

test.beforeEach(() => {
  process.env.URL = 'https://hub.example';
  delete process.env.OPENAI_API_KEY;
  delete process.env.OPENAI_MODEL;
  delete process.env.TUTOR_ALLOWED_ORIGINS;
  delete process.env.NETLIFY_DEV;
});

test.after(() => {
  if (originalEnv.apiKey === undefined) delete process.env.OPENAI_API_KEY;
  else process.env.OPENAI_API_KEY = originalEnv.apiKey;
  if (originalEnv.url === undefined) delete process.env.URL;
  else process.env.URL = originalEnv.url;
  if (originalEnv.model === undefined) delete process.env.OPENAI_MODEL;
  else process.env.OPENAI_MODEL = originalEnv.model;
  if (originalEnv.allowedOrigins === undefined) delete process.env.TUTOR_ALLOWED_ORIGINS;
  else process.env.TUTOR_ALLOWED_ORIGINS = originalEnv.allowedOrigins;
  if (originalEnv.netlifyDev === undefined) delete process.env.NETLIFY_DEV;
  else process.env.NETLIFY_DEV = originalEnv.netlifyDev;
  globalThis.fetch = originalFetch;
});

test('rejects unsupported methods and cross-origin requests', async () => {
  assert.equal((await tutor(request({}, 'https://hub.example', 'GET'))).status, 405);
  assert.equal((await tutor(request({}, 'https://attacker.example'))).status, 403);
  process.env.TUTOR_ALLOWED_ORIGINS = 'https://study.example,https://another.example';
  assert.equal((await tutor(request({}, 'https://study.example'))).status, 503);
});

test('keeps the tutor disabled when the server key is not configured', async () => {
  const response = await tutor(request({ mode: 'beginner', subject: 'ECE', topic: 'Signals', messages: [{ role: 'user', content: 'Explain sampling.' }] }));
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /OPENAI_API_KEY/);
});

test('validates tutor modes and bounded message payloads', async () => {
  process.env.OPENAI_API_KEY = 'test-secret';
  const invalid = await tutor(request({ mode: 'made-up', subject: 'ECE', topic: 'Signals', messages: [{ role: 'user', content: 'Hi' }] }));
  assert.equal(invalid.status, 400);
  const tooLarge = await tutor(request({ mode: 'beginner', subject: 'ECE', topic: 'Signals', messages: [{ role: 'user', content: 'x'.repeat(4001) }] }));
  assert.equal(tooLarge.status, 400);
});

test('sends provider credentials server-side and returns only the answer', async () => {
  process.env.OPENAI_API_KEY = 'test-secret';
  let outbound;
  globalThis.fetch = async (url, options) => {
    outbound = { url, options };
    return new Response(JSON.stringify({ choices: [{ message: { content: 'Sampling maps a continuous signal to discrete-time values.' } }] }), { status: 200 });
  };
  const response = await tutor(request({ mode: 'beginner', subject: 'Signals & Systems', topic: 'Sampling', messages: [{ role: 'user', content: 'Explain sampling.' }] }));
  assert.equal(response.status, 200);
  assert.equal((await response.json()).answer, 'Sampling maps a continuous signal to discrete-time values.');
  assert.equal(outbound.url, 'https://api.openai.com/v1/chat/completions');
  assert.equal(outbound.options.headers.Authorization, 'Bearer test-secret');
  assert.equal(JSON.parse(outbound.options.body).model, 'gpt-4o-mini');
});
