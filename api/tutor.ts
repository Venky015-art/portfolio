import { createTutorHandler } from '../src/server/tutor.js';

const tutor = createTutorHandler((name) => process.env[name]);
const WINDOW_MS = 60_000;
const REQUEST_LIMIT = 8;
const requestWindows = new Map<string, { start: number; count: number }>();

function rateLimited(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const now = Date.now();
  if (requestWindows.size > 2_000) {
    for (const [key, value] of requestWindows) {
      if (now - value.start >= WINDOW_MS) requestWindows.delete(key);
    }
  }
  const window = requestWindows.get(ip);
  if (!window || now - window.start >= WINDOW_MS) {
    requestWindows.set(ip, { start: now, count: 1 });
    return false;
  }
  if (window.count >= REQUEST_LIMIT) return true;
  window.count += 1;
  return false;
}

export default {
  async fetch(request: Request) {
    if (rateLimited(request)) {
      return Response.json({ error: 'The tutor is busy right now. Try again in a minute.' }, { status: 429 });
    }
    return tutor(request);
  },
};
