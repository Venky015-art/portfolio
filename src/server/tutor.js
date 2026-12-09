import { GoogleGenAI } from '@google/genai';

const MAX_BODY_BYTES = 3_500_000;
const MAX_IMAGE_URL_LENGTH = 3_200_000;
const MAX_TEXT_LENGTH = 4_000;
const ALLOWED_MODES = new Set(['beginner', 'numerical', 'pyq', 'quiz', 'revision']);
const HIGH_THINKING_MODES = new Set(['numerical', 'pyq']);
const HYDROGEN_MAX_OUTPUT_TOKENS = 32_768;

const modeInstructions = {
  beginner: 'Explain the exact question from first principles in simple English. Define only the technical terms needed. Respect any requested answer length; for “one short paragraph” or “concise”, use at most 3 short sentences and about 55 words, without headings, lists, examples, or a recap unless requested. Otherwise include an example or recap only when it helps.',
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

function geminiStatusError(status) {
  if (status === 400) return 'Gemini rejected this request. Try shortening the question and submit it again.';
  if (status === 401 || status === 403) return 'Gemini denied API access. The site owner should check the server key and its project permissions.';
  if (status === 404) return 'The configured Gemini model is unavailable to this API project.';
  if (status === 429) return 'Gemini usage limits were reached. Check the project limits in AI Studio and try again later.';
  if (status === 503 || status >= 500) return 'Gemini is temporarily unavailable. Please try again in a minute.';
  return 'Gemini returned an error (HTTP ' + status + '). Please try again.';
}

function extractTextFromSteps(steps) {
  if (!Array.isArray(steps)) return '';
  const textParts = [];
  for (let index = steps.length - 1; index >= 0; index -= 1) {
    const step = steps[index];
    if (step?.type === 'user_input') break;
    if (step?.type === 'model_output' && Array.isArray(step.content)) {
      const stepTexts = step.content
        .filter((item) => item?.type === 'text' && typeof item.text === 'string' && item.text.length > 0)
        .map((item) => item.text);
      if (stepTexts.length) textParts.unshift(stepTexts.join(''));
    }
  }
  return textParts.join('').trim();
}

function getProviderStatus(error) {
  if (typeof error?.body === 'string' && error.body.trim().startsWith('{')) {
    try {
      const parsed = JSON.parse(error.body);
      if (typeof parsed?.error?.status === 'string') return parsed.error.status;
    } catch { /* Ignore non-JSON error payloads. */ }
  }
  return undefined;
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

    const instructions = `You are a careful GATE ECE 2027 study tutor. The learner selected ${payload.subject}, topic ${payload.topic}. Focus on the newest user question. Use earlier turns only when that question refers to them, and never resume older unanswered questions. Respect any requested answer length. Answer the latest question even if its topic differs from the selected subject or topic; do not redirect it to the selected topic. ${modeInstructions[payload.mode]} Use simple English, verify calculations, and say when information is unclear instead of guessing. Format answers with short headings and concise lists when they improve clarity. Return valid, unescaped Markdown; do not place backslashes before Markdown markers. Write mathematical notation in standard LaTeX using dollar delimiters, group fractions and exponents explicitly (for example, $e^{V/(nV_T)}$), and avoid Unicode superscript notation. Explain introduced symbols and units. Never fabricate official exam questions, years, sources, or syllabus claims.`;
    const latestMessage = messages.at(-1);
    const lastCompletedTurn = messages.map((item) => item.role).lastIndexOf('assistant');
    const contextMessages = [
      ...(lastCompletedTurn >= 0 ? messages.slice(0, lastCompletedTurn + 1) : []),
      latestMessage,
    ];
    const inputSteps = contextMessages.map((item, index) => {
      const isLast = index === contextMessages.length - 1;
      const parts = [{ type: 'text', text: item.content }];
      if (isLast && image) {
        parts.push({ type: 'image', data: image.data, mime_type: image.mimeType });
      }
      return {
        type: item.role === 'assistant' ? 'model_output' : 'user_input',
        content: parts,
      };
    });

    const ai = new GoogleGenAI({ apiKey });
    const hydrogenThinkingLevel = HIGH_THINKING_MODES.has(payload.mode) ? 'high' : 'medium';
    const modelCandidates = [
      { model: 'gemini-4-hydrogen', thinkingLevel: hydrogenThinkingLevel },
      { model: 'gemini-3.5-flash-lite', thinkingLevel: 'low' },
    ];
    const requestDeadline = Date.now() + 45_000;
    let interaction = null;
    let lastHttpError = null;
    let requestError = null;

    for (let attempt = 0; attempt < modelCandidates.length; attempt += 1) {
      const candidate = modelCandidates[attempt];
      const timeoutMs = Math.min(20_000, requestDeadline - Date.now());
      if (timeoutMs <= 0) break;
      try {
        interaction = await ai.interactions.create(
          {
            model: candidate.model,
            system_instruction: instructions,
            input: inputSteps,
            store: false,
            generation_config: {
              max_output_tokens: HYDROGEN_MAX_OUTPUT_TOKENS,
              thinking_level: candidate.thinkingLevel,
            },
          },
          {
            retries: { strategy: 'none' },
            timeout_ms: timeoutMs,
          },
        );
        lastHttpError = null;
        break;
      } catch (error) {
        const status = typeof error?.statusCode === 'number'
          ? error.statusCode
          : typeof error?.status === 'number'
            ? error.status
            : null;
        if (status !== null) {
          lastHttpError = { status, providerStatus: getProviderStatus(error) };
          const fallbackOnStatus = status === 503 || status === 404 || status === 429;
          if (fallbackOnStatus && attempt < modelCandidates.length - 1) {
            console.warn(`[tutor] ${candidate.model} returned ${status}; falling back to ${modelCandidates[attempt + 1].model}.`);
            continue;
          }
          break;
        }

        requestError = error;
        const innerCause = error?.cause?.cause || error?.cause;
        const rawName = innerCause?.name || error?.name || 'UnknownError';
        const errorName = rawName === 'ConnectionError' && innerCause instanceof TypeError ? 'TypeError' : rawName;
        const timedOut = [
          'TimeoutError',
          'RequestTimeoutError',
          'APIConnectionTimeoutError',
          'AbortError',
          'RequestAbortedError',
        ].includes(error?.name) || ['TimeoutError', 'AbortError'].includes(innerCause?.name);
        const retryable = timedOut
          || ['APIConnectionError', 'ConnectionError', 'TypeError', 'UnexpectedClientError'].includes(error?.name)
          || innerCause instanceof TypeError;
        const causeCode = innerCause?.code || error?.cause?.code;
        console.error('[tutor] Gemini connection failed', {
          attempt: attempt + 1,
          model: candidate.model,
          errorName,
          ...(typeof causeCode === 'string' ? { causeCode } : {}),
        });
        if (attempt >= 1 || !retryable || Date.now() >= requestDeadline) break;
        await new Promise((resolve) => setTimeout(resolve, 250));
      }
    }

    if (lastHttpError) {
      console.error('[tutor] Gemini returned an error response', {
        httpStatus: lastHttpError.status,
        ...(lastHttpError.providerStatus ? { providerStatus: lastHttpError.providerStatus } : {}),
      });
      return json({ error: geminiStatusError(lastHttpError.status) }, lastHttpError.status === 429 ? 429 : 502);
    }

    if (!interaction) {
      const innerCause = requestError?.cause?.cause || requestError?.cause;
      const timedOut = [
        'TimeoutError',
        'RequestTimeoutError',
        'APIConnectionTimeoutError',
        'AbortError',
        'RequestAbortedError',
      ].includes(requestError?.name) || ['TimeoutError', 'AbortError'].includes(innerCause?.name);
      return json({
        error: timedOut
          ? 'Gemini took too long to respond. Try again shortly; the service may be busy.'
          : 'Could not connect to Gemini. Please retry; if this continues, check the server runtime logs.',
      }, timedOut ? 504 : 502);
    }

    const answer = (interaction.output_text || extractTextFromSteps(interaction.steps)).trim();
    if (!answer) return json({ error: 'Gemini returned an empty answer. Try rephrasing the question.' }, 502);
    return json({ answer });
  };
}
