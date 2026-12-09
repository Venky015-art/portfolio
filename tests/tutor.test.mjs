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

function interactionResponse(text) {
  return new Response(JSON.stringify({
    id: 'int_test_1',
    status: 'completed',
    steps: [{ type: 'model_output', content: [{ type: 'text', text }] }],
  }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}

async function captureRequest(input, init) {
  if (typeof Request !== 'undefined' && input instanceof Request) {
    const bodyText = await input.clone().text();
    return {
      url: input.url,
      headers: input.headers,
      body: JSON.parse(bodyText),
    };
  }
  return {
    url: String(input),
    headers: new Headers(init?.headers),
    body: JSON.parse(init?.body || '{}'),
  };
}

test('sends text and images to Gemini 4 Hydrogen via Interactions API and returns only the answer', async () => {
  setEnvironment({ GEMINI_API_KEY: 'test-secret' });
  let outbound;
  globalThis.fetch = async (input, init) => {
    outbound = await captureRequest(input, init);
    return interactionResponse('Sampling maps a continuous signal to discrete-time values.');
  };

  const response = await tutor(request(payload({ image: 'data:image/png;base64,YQ==' })));
  assert.equal(response.status, 200);
  assert.equal((await response.json()).answer, 'Sampling maps a continuous signal to discrete-time values.');
  assert.match(outbound.url, /\/v1\/interactions$/);
  assert.equal(outbound.headers.get('x-goog-api-key'), 'test-secret');
  const { body } = outbound;
  assert.equal(body.model, 'gemini-4-hydrogen');
  assert.equal(body.store, false);
  assert.deepEqual(body.input, [{
    type: 'user_input',
    content: [
      { type: 'text', text: 'Explain sampling.' },
      { type: 'image', data: 'YQ==', mime_type: 'image/png' },
    ],
  }]);
  assert.match(body.system_instruction, /GATE ECE 2027/);
  assert.match(body.system_instruction, /Focus on the newest user question/);
  assert.match(body.system_instruction, /Respect any requested answer length/);
  assert.match(body.system_instruction, /at most 3 short sentences and about 55 words/);
  assert.match(body.system_instruction, /group fractions and exponents explicitly/);
  assert.equal(body.generation_config.thinking_level, 'medium');
  assert.equal(body.generation_config.max_output_tokens, 32_768);
  assert.equal('temperature' in body.generation_config, false);
  assert.equal('top_p' in body.generation_config, false);
  assert.equal('thinkingBudget' in body.generation_config, false);
});

test('uses high thinking_level on Gemini 4 Hydrogen for numerical and pyq modes', async () => {
  setEnvironment({ GEMINI_API_KEY: 'test-secret' });
  let outbound;
  globalThis.fetch = async (input, init) => {
    outbound = await captureRequest(input, init);
    return interactionResponse('Solved step by step.');
  };

  const response = await tutor(request(payload({ mode: 'numerical' })));
  assert.equal(response.status, 200);
  assert.equal(outbound.body.model, 'gemini-4-hydrogen');
  assert.equal(outbound.body.generation_config.thinking_level, 'high');
});

test('drops unanswered failed questions and keeps the newest question', async () => {
  setEnvironment({ GEMINI_API_KEY: 'test-secret' });
  let outbound;
  globalThis.fetch = async (input, init) => {
    outbound = await captureRequest(input, init);
    return interactionResponse('The diode equation describes current through a diode.');
  };

  const messages = [
    { role: 'user', content: 'Why does BJT current increase?' },
    { role: 'user', content: 'Explain linear algebra.' },
    { role: 'user', content: 'Explain the ideal diode equation in one short paragraph.' },
  ];
  const response = await tutor(request(payload({ messages })));
  assert.equal(response.status, 200);
  assert.deepEqual(outbound.body.input, [{
    type: 'user_input',
    content: [{ type: 'text', text: 'Explain the ideal diode equation in one short paragraph.' }],
  }]);
});

test('preserves completed tutor exchanges while omitting older unanswered questions', async () => {
  setEnvironment({ GEMINI_API_KEY: 'test-secret' });
  let outbound;
  globalThis.fetch = async (input, init) => {
    outbound = await captureRequest(input, init);
    return interactionResponse('A concise answer.');
  };

  const messages = [
    { role: 'user', content: 'What is aliasing?' },
    { role: 'assistant', content: 'Aliasing occurs when sampling is too slow.' },
    { role: 'user', content: 'An older request that failed.' },
    { role: 'user', content: 'How can I prevent it?' },
  ];
  const response = await tutor(request(payload({ messages })));
  assert.equal(response.status, 200);
  assert.deepEqual(outbound.body.input, [
    { type: 'user_input', content: [{ type: 'text', text: 'What is aliasing?' }] },
    { type: 'model_output', content: [{ type: 'text', text: 'Aliasing occurs when sampling is too slow.' }] },
    { type: 'user_input', content: [{ type: 'text', text: 'How can I prevent it?' }] },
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
    return interactionResponse('A clean response.');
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
    if (calls === 1) return new Response(JSON.stringify({ error: { status: 'UNAVAILABLE' } }), { status: 503, headers: { 'Content-Type': 'application/json' } });
    return new Response(JSON.stringify({ error: { status: 'PERMISSION_DENIED', message: 'private provider details' } }), { status: 403, headers: { 'Content-Type': 'application/json' } });
  };

  const response = await tutor(request(payload()));
  const result = await response.json();
  assert.equal(response.status, 502);
  assert.equal(calls, 2);
  assert.match(result.error, /check the server key and its project permissions/i);
  assert.equal(result.error.includes('private provider details'), false);
});

test('falls back to gemini-3.5-flash-lite when gemini-4-hydrogen returns 503 UNAVAILABLE', async () => {
  setEnvironment({ GEMINI_API_KEY: 'test-secret' });
  const models = [];
  globalThis.fetch = async (input, init) => {
    const captured = await captureRequest(input, init);
    models.push(captured.body.model);
    if (models.length === 1) return new Response(JSON.stringify({ error: { status: 'UNAVAILABLE' } }), { status: 503, headers: { 'Content-Type': 'application/json' } });
    return interactionResponse('Fallback answer worked.');
  };

  const response = await tutor(request(payload()));
  assert.equal(response.status, 200);
  assert.equal((await response.json()).answer, 'Fallback answer worked.');
  assert.deepEqual(models, ['gemini-4-hydrogen', 'gemini-3.5-flash-lite']);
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
  globalThis.fetch = async (input, init) => {
    outbound = await captureRequest(input, init);
    return interactionResponse('A sampled signal is represented at discrete time instants.');
  };

  const response = await vercelTutor.fetch(request(payload(), 'https://hub.example', 'POST', '198.51.100.77'));
  assert.equal(response.status, 200);
  assert.equal((await response.json()).answer, 'A sampled signal is represented at discrete time instants.');
  assert.equal(outbound.headers.get('x-goog-api-key'), 'test-vercel-secret');
  assert.equal(outbound.body.model, 'gemini-4-hydrogen');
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
