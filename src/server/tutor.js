const MAX_BODY_BYTES = 3_500_000;
const MAX_IMAGE_URL_LENGTH = 3_200_000;
const MAX_TEXT_LENGTH = 4_000;
const ALLOWED_MODES = new Set(['beginner', 'numerical', 'pyq', 'quiz', 'revision']);

const modeInstructions = {
  beginner: 'Explain from first principles using simple English, define technical terms, show one small worked example, and end with a short recap.',
  numerical: 'Solve step by step. List given values and the requested quantity, choose and justify a formula, show substitutions and units, then check the result.',
  pyq: 'Explain the supplied question and underlying concept. Never claim a question is an official GATE PYQ unless the learner supplied a verifiable source. Explain distractors when possible.',
  quiz: 'Create a short quiz based on the requested topic. Label every question AI-generated practice, support MCQ/MSQ/NAT where appropriate, and put answers with explanations after the questions.',
  revision: 'Create concise revision notes, key equations with their conditions, and a short self-check quiz. Distinguish suggestions from official syllabus facts.',
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

function normalizeOrigin(value) {
  if (!value) return '';
  try { return new URL(value.startsWith('http') ? value : `https://${value}`).origin; }
  catch { return ''; }
}

export function createTutorHandler(readEnvironment) {
  function isAllowedOrigin(origin) {
    if (!origin) return false;
    const configured = [
      readEnvironment('URL'),
      readEnvironment('DEPLOY_PRIME_URL'),
      readEnvironment('VERCEL_URL'),
      readEnvironment('VERCEL_PROJECT_PRODUCTION_URL'),
    ].map(normalizeOrigin).filter(Boolean);
    const extraOrigins = (readEnvironment('TUTOR_ALLOWED_ORIGINS') || '').split(',').map((value) => value.trim()).filter(Boolean);
    const localOrigins = ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:5173', 'http://localhost:5174', 'http://127.0.0.1:3000', 'http://127.0.0.1:3001', 'http://127.0.0.1:5173', 'http://127.0.0.1:5174'];
    const localDevelopment = readEnvironment('NETLIFY_DEV') === 'true'
      || readEnvironment('VERCEL_ENV') === 'development'
      || readEnvironment('NODE_ENV') === 'development';
    return configured.includes(origin) || extraOrigins.includes(origin) || (localDevelopment && localOrigins.includes(origin));
  }

  return async function tutorHandler(request) {
    if (request.method !== 'POST') return json({ error: 'Use POST for tutor requests.' }, 405);
    if (!isAllowedOrigin(request.headers.get('origin'))) return json({ error: 'Request origin is not allowed.' }, 403);

    let payload;
    try {
      const raw = await request.text();
      if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) return json({ error: 'That request is too large. Use an image under 2.2 MB.' }, 413);
      payload = JSON.parse(raw);
    } catch {
      return json({ error: 'The request was not valid JSON.' }, 400);
    }

    if (!payload || !ALLOWED_MODES.has(payload.mode || '') || typeof payload.subject !== 'string' || typeof payload.topic !== 'string') {
      return json({ error: 'Choose a valid tutor mode, subject, and topic.' }, 400);
    }
    if (payload.subject.length > 120 || payload.topic.length > 160 || !Array.isArray(payload.messages) || payload.messages.length < 1 || payload.messages.length > 12) {
      return json({ error: 'Provide a subject, topic, and between 1 and 12 recent messages.' }, 400);
    }
    const messages = payload.messages.map((item) => {
      if (!item || !['user', 'assistant'].includes(item.role || '') || typeof item.content !== 'string' || item.content.length > MAX_TEXT_LENGTH) return null;
      return { role: item.role, content: item.content };
    });
    if (messages.some((item) => !item) || messages.at(-1)?.role !== 'user') {
      return json({ error: 'Conversation messages must end with your question.' }, 400);
    }

    let image;
    if (payload.image !== undefined) {
      if (typeof payload.image !== 'string' || payload.image.length > MAX_IMAGE_URL_LENGTH || !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(payload.image)) {
        return json({ error: 'Use a PNG, JPEG, or WebP image under 2.2 MB.' }, 400);
      }
      const separator = payload.image.indexOf(',');
      image = {
        mimeType: payload.image.slice(5, payload.image.indexOf(';')),
        data: payload.image.slice(separator + 1),
      };
    }

    const apiKey = readEnvironment('GEMINI_API_KEY');
    if (!apiKey) return json({ error: 'The AI tutor is not configured for this deploy.' }, 503);

    const instructions = `You are a careful GATE ECE 2027 study tutor. The learner selected ${payload.subject}, topic ${payload.topic}. ${modeInstructions[payload.mode]} Use simple English, verify calculations, and say when information is unclear instead of guessing. Format answers with short headings and concise lists when they improve clarity. Return valid, unescaped Markdown; do not place backslashes before Markdown markers. Use readable equations, with inline math in single dollar delimiters and standalone equations in double dollar delimiters; explain introduced symbols and units. Never fabricate official exam questions, years, sources, or syllabus claims.`;
    const contents = messages.map((item) => ({
      role: item.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: item.content }],
    }));
    if (image) contents.at(-1)?.parts.push({ inline_data: { mime_type: image.mimeType, data: image.data } });

    try {
      const upstream = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent', {
        method: 'POST',
        headers: { 'x-goog-api-key': apiKey, 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(30_000),
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: instructions }] },
          contents,
          generationConfig: { maxOutputTokens: 1_400, temperature: 0.2 },
        }),
      });
      const data = await upstream.json();
      if (!upstream.ok) return json({ error: upstream.status === 429 ? 'The tutor is busy right now. Try again in a minute.' : 'The tutor could not answer this request. Try again shortly.' }, upstream.status === 429 ? 429 : 502);
      const answer = (data.candidates?.[0]?.content?.parts || []).map((item) => item.text || '').filter(Boolean).join('\n').trim();
      if (!answer) return json({ error: 'The tutor returned an empty answer. Try rephrasing the question.' }, 502);
      return json({ answer });
    } catch {
      return json({ error: 'The tutor service could not be reached. Please try again.' }, 502);
    }
  };
}
