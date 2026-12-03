const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
});

const modes = new Set(['beginner', 'numerical', 'pyq', 'quiz', 'revision']);
const modeInstructions = {
  beginner: 'Explain from first principles using simple English, define technical terms, show a small worked example, and end with a short recap.',
  numerical: 'Solve step by step. List given values and the requested quantity, select and justify a formula, show substitutions and units, then check the result.',
  pyq: 'Explain the provided question and concept. Never claim a question is an official GATE PYQ unless the user supplied a verifiable source. Explain distractors when possible.',
  quiz: 'Create a short practice quiz based on the requested topic. Label every generated question as AI-generated practice, support MCQ/MSQ/NAT, and include answers with explanations after the questions.',
  revision: 'Create concise revision notes, key equations with conditions, and a short self-check quiz. Distinguish derived suggestions from official syllabus facts.',
};

function allowedOrigin(origin) {
  if (!origin) return false;
  const allowed = [process.env.URL, process.env.DEPLOY_PRIME_URL]
    .filter(Boolean)
    .map((value) => { try { return new URL(value).origin; } catch { return ''; } });
  const configured = (process.env.TUTOR_ALLOWED_ORIGINS || '').split(',').map((item) => item.trim()).filter(Boolean);
  const localOrigins = ['http://localhost:5173', 'http://localhost:5174', 'http://127.0.0.1:5173', 'http://127.0.0.1:5174'];
  return allowed.includes(origin) || configured.includes(origin) || (process.env.NETLIFY_DEV === 'true' && localOrigins.includes(origin));
}

export default async (request) => {
  if (request.method !== 'POST') return json({ error: 'Use POST for tutor requests.' }, 405);
  if (!allowedOrigin(request.headers.get('origin'))) return json({ error: 'Request origin is not allowed.' }, 403);
  if (!process.env.OPENAI_API_KEY) return json({ error: 'AI tutor is not configured. Add OPENAI_API_KEY in Netlify environment variables and redeploy.' }, 503);
  const contentLength = Number(request.headers.get('content-length') || 0);
  if (contentLength > 7_000_000) return json({ error: 'Request is too large. Keep images under 5 MB.' }, 413);

  let payload;
  try {
    const body = await request.text();
    if (new TextEncoder().encode(body).byteLength > 7_000_000) return json({ error: 'Request is too large. Keep images under 5 MB.' }, 413);
    payload = JSON.parse(body);
  } catch {
    return json({ error: 'Request body must be valid JSON.' }, 400);
  }
  if (!payload || !modes.has(payload.mode) || typeof payload.subject !== 'string' || typeof payload.topic !== 'string') {
    return json({ error: 'Choose a valid tutor mode, subject, and topic.' }, 400);
  }
  if (!Array.isArray(payload.messages) || payload.messages.length < 1 || payload.messages.length > 12) {
    return json({ error: 'Provide between 1 and 12 conversation messages.' }, 400);
  }
  const messages = payload.messages.map((item) => {
    if (!item || !['user', 'assistant'].includes(item.role) || typeof item.content !== 'string' || item.content.length > 4000) return null;
    return { role: item.role, content: item.content };
  });
  if (messages.some((item) => !item)) return json({ error: 'Each message must be plain text under 4,000 characters.' }, 400);

  let image;
  if (payload.image !== undefined) {
    if (typeof payload.image !== 'string' || !/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(payload.image)) {
      return json({ error: 'Use a PNG, JPEG, or WebP image.' }, 400);
    }
    const encoded = payload.image.split(',')[1] || '';
    if (encoded.length > 7_000_000) return json({ error: 'Image is too large. Keep it under 5 MB.' }, 413);
    image = payload.image;
  }

  const system = `You are a GATE ECE 2027 study tutor. The student selected ${payload.subject}, topic ${payload.topic}. ${modeInstructions[payload.mode]} Use simple English, be explicit about uncertainty, and verify arithmetic. Do not fabricate official exam questions, years, sources, or syllabus claims.`;
  const apiMessages = [{ role: 'system', content: system }, ...messages];
  if (image) {
    const last = apiMessages.at(-1);
    if (last.role !== 'user') return json({ error: 'Attach an image to a user question.' }, 400);
    last.content = [
      { type: 'text', text: last.content },
      { type: 'image_url', image_url: { url: image, detail: 'low' } },
    ];
  }

  let response;
  try {
    response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
        messages: apiMessages,
        max_tokens: 1200,
        temperature: 0.3,
      }),
    });
  } catch {
    return json({ error: 'The AI provider could not be reached. Please try again later.' }, 502);
  }
  if (!response.ok) return json({ error: 'The AI tutor request failed. Check the server provider configuration and try again.' }, 502);
  let result;
  try { result = await response.json(); } catch { return json({ error: 'The AI provider returned an unreadable response.' }, 502); }
  const answer = result.choices?.[0]?.message?.content;
  if (typeof answer !== 'string' || !answer.trim()) return json({ error: 'The AI provider returned no explanation.' }, 502);
  return json({ answer: answer.trim() });
};
