import test from 'node:test';
import assert from 'node:assert/strict';
import tutor, { config } from '../netlify/functions/tutor.mts';

const originalNetlify = globalThis.Netlify;
const originalFetch = globalThis.fetch;
let environment;

function setEnvironment(values = {}) {
  environment = { URL: 'https://hub.example', ...values };
  globalThis.Netlify = { env: { get: (name) => environment[name] } };
}

function payload(overrides = {}) {
  return {
    mode: 'beginner',
    subject: 'Signals & Systems',
    topic: 'Sampling',
    messages: [{ role: 'user', content: 'Explain sampling.' }],
    ...overrides,
  };
}

function request(body, origin = 'https://hub.example', method = 'POST') {
  return new Request('https://hub.example/api/tutor', {
    method,
    headers: { Origin: origin, 'Content-Type': 'application/json' },
    body: method === 'POST' ? JSON.stringify(body) : undefined,
  });
}

test.beforeEach(() => {
  setEnvironment();
  globalThis.fetch = originalFetch;
});

test.after(() => {
  if (originalNetlify === undefined) delete globalThis.Netlify;
  else globalThis.Netlify = originalNetlify;
  globalThis.fetch = originalFetch;
});

test('rejects unsupported methods and unapproved origins', async () => {
  assert.equal((await tutor(request({}, 'https://hub.example', 'GET'))).status, 405);
  assert.equal((await tutor(request({}, 'https://attacker.example'))).status, 403);
});

test('keeps the tutor disabled when the server-side Gemini key is missing', async () => {
  const response = await tutor(request(payload()));
  assert.equal(response.status, 503);
});

test('validates supported modes and bounded conversation messages', async () => {
  setEnvironment({ GEMINI_API_KEY: 'test-secret' });
  const invalidMode = await tutor(request(payload({ mode: 'made-up' })));
  assert.equal(invalidMode.status, 400);
  const oversized = await tutor(request(payload({ messages: [{ role: 'user', content: 'x'.repeat(4_001) }] })));
  assert.equal(oversized.status, 400);
  const wrongEnding = await tutor(request(payload({ messages: [{ role: 'assistant', content: 'hello' }] })));
  assert.equal(wrongEnding.status, 400);
});

test('sends text and images to Gemini server-side and returns only the answer', async () => {
  setEnvironment({ GEMINI_API_KEY: 'test-secret' });
  let outbound;
  globalThis.fetch = async (url, options) => {
    outbound = { url, options };
    return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: 'Sampling maps a continuous signal to discrete-time values.' }] } }] }), { status: 200 });
  };

  const response = await tutor(request(payload({ image: 'data:image/png;base64,YQ==' })));
  assert.equal(response.status, 200);
  assert.equal((await response.json()).answer, 'Sampling maps a continuous signal to discrete-time values.');
  assert.match(outbound.url, /gemini-3\.8-flash:generateContent/);
  assert.equal(outbound.options.headers['x-goog-api-key'], 'test-secret');
  const body = JSON.parse(outbound.options.body);
  assert.equal(body.contents.at(-1).parts[0].text, 'Explain sampling.');
  assert.deepEqual(body.contents.at(-1).parts[1].inline_data, { mime_type: 'image/png', data: 'YQ==' });
  assert.match(body.systemInstruction.parts[0].text, /GATE ECE 2027/);
});

test('applies the configured Netlify rate limit', () => {
  assert.deepEqual(config.rateLimit, { windowLimit: 8, windowSize: 60, aggregateBy: ['ip', 'domain'] });
});
