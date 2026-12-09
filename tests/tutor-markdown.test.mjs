import test from 'node:test';
import assert from 'node:assert/strict';
import { formatTutorMath, normalizeTutorMarkdown, parseTutorMarkdown, tokenizeTutorInline } from '../src/lib/tutorMarkdown.js';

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

test('renders inline and display math as readable equations', () => {
  const inline = tokenizeTutorInline('Voltage follows $V = I \\cdot R$.');
  assert.deepEqual(inline, [
    { type: 'text', value: 'Voltage follows ' },
    { type: 'math', value: 'V = I \\cdot R' },
    { type: 'text', value: '.' },
  ]);
  assert.equal(formatTutorMath('V = I \\cdot R'), 'V = I · R');
  assert.equal(formatTutorMath('f_s \\ge 2f_m \\le f_0'), 'fₛ ≥ 2fₘ ≤ f₀');
  assert.equal(formatTutorMath('V_1 = \\frac{1}{2}x^2'), 'V₁ = (1)/(2)x²');
  const blocks = parseTutorMarkdown('The relation is $V = IR$.\n\n$$V \\propto I$$');
  assert.deepEqual(blocks.map((block) => block.type), ['paragraph', 'math-block']);
  assert.equal(blocks[1].value, 'V \\propto I');
  assert.equal(formatTutorMath(blocks[1].value), 'V ∝ I');
});
