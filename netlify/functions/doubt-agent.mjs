const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { 'content-type': 'application/json; charset=utf-8' },
});

const agentInstructions = {
  tutor: 'Act as a patient GATE ECE concept tutor. Explain ideas clearly, step by step when useful, and check understanding with a short follow-up question.',
  quizzer: 'Act as a GATE ECE quiz coach. Ask one relevant practice question at a time, wait for the student to attempt it, then explain the answer and offer the next question.',
  planner: 'Act as a practical study planner. Ask for missing constraints such as available study hours, exam date, and weak subjects before making a realistic revision plan. Never promise a rank or outcome.',
  'exam-coach': 'Act as a GATE ECE exam strategy coach. Give practical advice about time management, question selection, and accuracy. Do not invent official exam rules or dates.',
};

const safetyInstructions = 'If you are unsure, say so. Do not invent official exam dates, syllabus requirements, or past-paper citations; direct students to official GATE sources for authoritative information.';

export default async (request) => {
  if (request.method !== 'POST') {
    return json({ error: 'Use POST to ask a question.' }, 405);
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return json({ error: 'The AI assistant is not configured yet. Add GEMINI_API_KEY to the Netlify site environment variables.' }, 503);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'The request body must be valid JSON.' }, 400);
  }

  if (!body || typeof body !== 'object' || Array.isArray(body) || !agentInstructions[body.agent]) {
    return json({ error: 'Choose a supported study assistant.' }, 400);
  }

  if (!Array.isArray(body.messages) || body.messages.length === 0 || body.messages.length > 10) {
    return json({ error: 'Send between 1 and 10 chat messages.' }, 400);
  }

  const messages = body.messages.map((message) => ({
    role: message?.role,
    content: typeof message?.content === 'string' ? message.content.trim() : '',
  }));
  if (messages.some((message) => !['user', 'assistant'].includes(message.role) || !message.content || message.content.length > 2000)
    || messages[messages.length - 1].role !== 'user'
    || messages.reduce((total, message) => total + message.content.length, 0) > 8000) {
    return json({ error: 'Messages must contain valid user and assistant text within the conversation size limit.' }, 400);
  }

  let upstream;
  try {
    upstream = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite')}:generateContent`, {
      method: 'POST',
      headers: {
        'x-goog-api-key': apiKey,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: `${agentInstructions[body.agent]} ${safetyInstructions}` }],
        },
        contents: messages.map((message) => ({
          role: message.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: message.content }],
        })),
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 700,
        },
      }),
      signal: AbortSignal.timeout(30000),
    });
  } catch {
    return json({ error: 'Could not reach the AI service. Please try again.' }, 502);
  }

  if (!upstream.ok) {
    console.error(`Gemini API request failed with status ${upstream.status}.`);
    const error = upstream.status === 400 || upstream.status === 401 || upstream.status === 403
      ? 'Gemini rejected the API key or request. Check GEMINI_API_KEY and the configured model in Netlify.'
      : upstream.status === 429
        ? 'The AI service is busy or its request limit was reached. Please try again shortly.'
        : 'The AI service could not answer right now. Please try again.';
    return json({ error }, 502);
  }

  let result;
  try {
    result = await upstream.json();
  } catch {
    return json({ error: 'The AI service returned an unreadable response. Please try again.' }, 502);
  }

  const candidate = result.candidates?.[0];
  if (candidate?.finishReason === 'SAFETY') {
    return json({ error: 'Gemini could not answer that as phrased. Try rewording your question.' }, 422);
  }
  const answer = candidate?.content?.parts?.map((part) => part.text || '').join('').trim();
  if (!answer) {
    return json({ error: 'The AI service returned an empty answer. Please try again.' }, 502);
  }

  return json({ answer: answer.trim() });
};
