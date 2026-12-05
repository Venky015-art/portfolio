import { createTutorHandler } from '../../src/server/tutor.js';

function readNetlifyEnvironment(name: string) {
  const netlify = (globalThis as { Netlify?: { env?: { get?: (key: string) => string | undefined } } }).Netlify;
  return netlify?.env?.get?.(name) ?? process.env[name];
}

export default createTutorHandler(readNetlifyEnvironment);

export const config = {
  path: '/.netlify/functions/tutor',
  method: ['POST'],
  rateLimit: { windowLimit: 8, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
