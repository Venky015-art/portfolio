import test from 'node:test';
import assert from 'node:assert/strict';
import { createPyqPdfHandler, resolvePyqPaperParams } from '../src/server/pyqPdf.js';

test('resolvePyqPaperParams builds allowlisted ExamGOAL slug and rejects invalid inputs', () => {
  const valid = resolvePyqPaperParams('https://gate-ece-hub.vercel.app/api/pyq-pdf?year=2026&set=Main+paper');
  assert.equal(valid.slug, 'gate-ece-2026');
  assert.equal(valid.upstreamUrl, 'https://pdf.questions.examgoal.com/download/paper/gate/gate-ece/gate-ece-2026/en.pdf');

  const multiSet = resolvePyqPaperParams('https://gate-ece-hub.vercel.app/api/pyq-pdf?year=2016&set=Set+2');
  assert.equal(multiSet.slug, 'gate-ece-2016-set-2');

  const badYear = resolvePyqPaperParams('https://gate-ece-hub.vercel.app/api/pyq-pdf?year=1999');
  assert.equal(badYear.status, 400);

  const badSet = resolvePyqPaperParams('https://gate-ece-hub.vercel.app/api/pyq-pdf?year=2026&set=Set+99');
  assert.equal(badSet.status, 400);
});

test('createPyqPdfHandler serves PDF inline so browser previews without downloading', async () => {
  const handler = createPyqPdfHandler(async () => new Response(new Uint8Array([37, 80, 68, 70]), {
    status: 200,
    headers: {
      'content-type': 'application/pdf',
      'content-disposition': 'attachment; filename="GATE ECE 2026.pdf"',
    },
  }));

  const response = await handler(new Request('https://gate-ece-hub.vercel.app/api/pyq-pdf?year=2026'));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('content-type'), 'application/pdf');
  assert.equal(response.headers.get('content-disposition'), 'inline; filename="gate-ece-2026.pdf"');
});

test('createPyqPdfHandler rejects non-GET requests', async () => {
  const handler = createPyqPdfHandler();
  const response = await handler(new Request('https://gate-ece-hub.vercel.app/api/pyq-pdf?year=2026', { method: 'POST' }));
  assert.equal(response.status, 405);
});
