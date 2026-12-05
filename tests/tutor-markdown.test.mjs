import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeTutorMarkdown, parseTutorMarkdown, tokenizeTutorInline } from '../src/lib/tutorMarkdown.js';

test('turns escaped emphasis and asterisk bullets into formatted content', () => {
  const slash = String.fromCharCode(92);
  const tick = String.fromCharCode(96);
  const answer = slash + '**Sampling theorem' + slash + '**\n\n'
    + slash + '* A band-limited signal has a maximum frequency B.\n'
    + slash + '* Its Nyquist sampling rate is at least ' + slash + tick + '2B' + slash + tick + '.';
  const blocks = parseTutorMarkdown(answer);

  assert.equal(blocks[0].type, 'paragraph');
  assert.deepEqual(tokenizeTutorInline(blocks[0].lines[0]), [{ type: 'strong', value: 'Sampling theorem' }]);
  assert.equal(blocks[1].type, 'unordered-list');
  assert.equal(blocks[1].items.length, 2);
  assert.deepEqual(tokenizeTutorInline(blocks[1].items[1]), [
    { type: 'text', value: 'Its Nyquist sampling rate is at least ' },
    { type: 'code', value: '2B' },
    { type: 'text', value: '.' },
  ]);
  assert.equal(normalizeTutorMarkdown(answer).includes(slash + '*'), false);
});

test('keeps headings, numbered steps, and fenced code in readable blocks', () => {
  const fence = String.fromCharCode(96).repeat(3);
  const answer = '# Solution\n1. Apply the formula.\n2. Substitute the values.\n\n'
    + fence + 'text\nVout = Av Vin\n' + fence;
  const blocks = parseTutorMarkdown(answer);

  assert.deepEqual(blocks.map((block) => block.type), ['heading', 'ordered-list', 'code-block']);
  assert.equal(blocks[0].level, 1);
  assert.deepEqual(blocks[1].items, ['Apply the formula.', 'Substitute the values.']);
  assert.equal(blocks[2].value, 'Vout = Av Vin');
});
