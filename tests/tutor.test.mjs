import test from 'node:test';
import assert from 'node:assert/strict';
import tutor, { config } from '../netlify/functions/tutor.mts';
import vercelTutor from '../api/tutor.ts';

const originalNetlify = globalThis.Netlify;
const originalFetch = globalThis.fetch;
const envKeys = ['URL', 'DEPLOY_PRIME_URL', 'VERCEL_URL', 'VERCEL_PROJECT_PRODUCTION_URL', 'GEMINI_API_KEY', 'TUTOR_ALLOWED_ORIGINS', 'NETLIFY_DEV', 'VERCEL_ENV'];
const originalEnvironment = Object.fromEntries(envKeys.map((key) => [key, process.env[key]]));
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

function request(body, origin = 'https://hub.example', method = 'POST', ip = '198.51.100.1') {
  return new Request('https://hub.example/api/tutor', {
    method,
    headers: { Origin: origin, 'Content-Type': 'application/json', 'x-forwarded-for': ip },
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
  for (const key of envKeys) {
    if (originalEnvironment[key] === undefined) delete process.env[key];
    else process.env[key] = originalEnvironment[key];
  }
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
  assert.match(outbound.url, /gemini-3\.5-flash-lite:generateContent/);
  assert.equal(outbound.options.headers['x-goog-api-key'], 'test-secret');
  const body = JSON.parse(outbound.options.body);
  assert.equal(body.contents.at(-1).parts[0].text, 'Explain sampling.');
  assert.deepEqual(body.contents.at(-1).parts[1].inline_data, { mime_type: 'image/png', data: 'YQ==' });
  assert.match(body.systemInstruction.parts[0].text, /GATE ECE 2027/);
  assert.match(body.systemInstruction.parts[0].text, /Focus on the newest user question/);
  assert.match(body.systemInstruction.parts[0].text, /Respect any requested answer length/);
  assert.match(body.systemInstruction.parts[0].text, /at most 3 short sentences and about 55 words/);
  assert.match(body.systemInstruction.parts[0].text, /group fractions and exponents explicitly/);
  assert.deepEqual(body.generationConfig.thinkingConfig, { thinkingLevel: 'minimal' });
  assert.equal('temperature' in body.generationConfig, false);
});

test('drops unanswered failed questions and keeps the newest question', async () => {
  setEnvironment({ GEMINI_API_KEY: 'test-secret' });
  let outbound;
  globalThis.fetch = async (url, options) => {
    outbound = { url, options };
    return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: 'The diode equation describes current through a diode.' }] } }] }), { status: 200 });
  };

  const messages = [
    { role: 'user', content: 'Why does BJT current increase?' },
    { role: 'user', content: 'Explain linear algebra.' },
    { role: 'user', content: 'Explain the ideal diode equation in one short paragraph.' },
  ];
  const response = await tutor(request(payload({ messages })));
  assert.equal(response.status, 200);
  const body = JSON.parse(outbound.options.body);
  assert.deepEqual(body.contents, [{ role: 'user', parts: [{ text: 'Explain the ideal diode equation in one short paragraph.' }] }]);
});

test('preserves completed tutor exchanges while omitting older unanswered questions', async () => {
  setEnvironment({ GEMINI_API_KEY: 'test-secret' });
  let outbound;
  globalThis.fetch = async (url, options) => {
    outbound = { url, options };
    return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: 'A concise answer.' }] } }] }), { status: 200 });
  };

  const messages = [
    { role: 'user', content: 'What is aliasing?' },
    { role: 'assistant', content: 'Aliasing occurs when sampling is too slow.' },
    { role: 'user', content: 'An older request that failed.' },
    { role: 'user', content: 'How can I prevent it?' },
  ];
  const response = await tutor(request(payload({ messages })));
  assert.equal(response.status, 200);
  const body = JSON.parse(outbound.options.body);
  assert.deepEqual(body.contents, [
    { role: 'user', parts: [{ text: 'What is aliasing?' }] },
    { role: 'model', parts: [{ text: 'Aliasing occurs when sampling is too slow.' }] },
    { role: 'user', parts: [{ text: 'How can I prevent it?' }] },
  ]);
});

test('retries one transient Gemini connection failure without exposing the key', async () => {
  setEnvironment({ GEMINI_API_KEY: 'test-secret' });
  let calls = 0;
  const originalConsoleError = console.error;
  const diagnostics = [];
  console.error = (...args) => diagnostics.push(args);
  globalThis.fetch = async () => {
    calls += 1;
    if (calls === 1) throw new TypeError('simulated network failure');
    return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: 'A clean response.' }] } }] }), { status: 200 });
  };

  try {
    const response = await tutor(request(payload()));
    assert.equal(response.status, 200);
    assert.equal((await response.json()).answer, 'A clean response.');
  } finally {
    console.error = originalConsoleError;
  }
  assert.equal(calls, 2);
  assert.equal(JSON.stringify(diagnostics).includes('test-secret'), false);
  assert.equal(diagnostics[0][1].errorName, 'TypeError');
});

test('retries one transient Gemini 503 and returns an actionable key error', async () => {
  setEnvironment({ GEMINI_API_KEY: 'test-secret' });
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    if (calls === 1) return new Response(JSON.stringify({ error: { status: 'UNAVAILABLE' } }), { status: 503 });
    return new Response(JSON.stringify({ error: { status: 'PERMISSION_DENIED', message: 'private provider details' } }), { status: 403 });
  };

  const response = await tutor(request(payload()));
  const result = await response.json();
  assert.equal(response.status, 502);
  assert.equal(calls, 2);
  assert.match(result.error, /check the server key and its project permissions/i);
  assert.equal(result.error.includes('private provider details'), false);
});

test('falls back to gemini-2.5-flash when gemini-3.5-flash-lite returns 503 UNAVAILABLE', async () => {
  setEnvironment({ GEMINI_API_KEY: 'test-secret' });
  const urls = [];
  globalThis.fetch = async (url) => {
    urls.push(url);
    if (urls.length === 1) return new Response(JSON.stringify({ error: { status: 'UNAVAILABLE' } }), { status: 503 });
    return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: 'Fallback answer worked.' }] } }] }), { status: 200 });
  };

  const response = await tutor(request(payload()));
  assert.equal(response.status, 200);
  assert.equal((await response.json()).answer, 'Fallback answer worked.');
  assert.match(urls[0], /gemini-3\.5-flash-lite:generateContent/);
  assert.match(urls[1], /gemini-2\.5-flash:generateContent/);
});

test('returns a clear timeout message after a bounded retry', async () => {
  setEnvironment({ GEMINI_API_KEY: 'test-secret' });
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    throw new DOMException('request timeout', 'TimeoutError');
  };

  const response = await tutor(request(payload()));
  const result = await response.json();
  assert.equal(response.status, 504);
  assert.equal(calls, 2);
  assert.match(result.error, /took too long to respond/i);
});

test('applies the configured Netlify rate limit', () => {
  assert.deepEqual(config.rateLimit, { windowLimit: 8, windowSize: 60, aggregateBy: ['ip', 'domain'] });
});

test('Vercel route accepts its project domain and keeps Gemini calls server-side', async () => {
  delete globalThis.Netlify;
  process.env.VERCEL_PROJECT_PRODUCTION_URL = 'hub.example';
  process.env.GEMINI_API_KEY = 'test-vercel-secret';
  let outbound;
  globalThis.fetch = async (url, options) => {
    outbound = { url, options };
    return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: 'A sampled signal is represented at discrete time instants.' }] } }] }), { status: 200 });
  };

  const response = await vercelTutor.fetch(request(payload(), 'https://hub.example', 'POST', '198.51.100.77'));
  assert.equal(response.status, 200);
  assert.equal((await response.json()).answer, 'A sampled signal is represented at discrete time instants.');
  assert.equal(outbound.options.headers['x-goog-api-key'], 'test-vercel-secret');
});

test('Vercel tutor route limits repeated calls per function instance', async () => {
  delete globalThis.Netlify;
  process.env.VERCEL_PROJECT_PRODUCTION_URL = 'hub.example';
  delete process.env.GEMINI_API_KEY;
  const responses = [];
  for (let index = 0; index < 9; index += 1) {
    responses.push(await vercelTutor.fetch(request(payload(), 'https://hub.example', 'POST', '198.51.100.88')));
  }
  assert.equal(responses[7].status, 503);
  assert.equal(responses[8].status, 429);
});
