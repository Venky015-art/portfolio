import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateScientificExpression, formatCalcNumber } from '../src/lib/scientificCalculator.js';

test('evaluates arithmetic, powers, precedence, and parentheses accurately', () => {
  assert.equal(formatCalcNumber(evaluateScientificExpression('2+3*4')), '14');
  assert.equal(formatCalcNumber(evaluateScientificExpression('(2+3)*4')), '20');
  assert.equal(formatCalcNumber(evaluateScientificExpression('2^3^2')), '512');
  assert.equal(formatCalcNumber(evaluateScientificExpression('17 Mod 5')), '2');
  assert.equal(formatCalcNumber(evaluateScientificExpression('2π')), formatCalcNumber(2 * Math.PI));
  assert.equal(formatCalcNumber(evaluateScientificExpression('5!')), '120');
});

test('supports DEG and RAD trigonometric and inverse trigonometric calculations', () => {
  assert.equal(formatCalcNumber(evaluateScientificExpression('sin(30)', 'DEG')), '0.5');
  assert.equal(formatCalcNumber(evaluateScientificExpression('cos(60)', 'DEG')), '0.5');
  assert.equal(formatCalcNumber(evaluateScientificExpression('cos(90)', 'DEG')), '0');
  assert.equal(formatCalcNumber(evaluateScientificExpression('tan(45)', 'DEG')), '1');
  assert.equal(formatCalcNumber(evaluateScientificExpression('asin(0.5)', 'DEG')), '30');

  assert.equal(formatCalcNumber(evaluateScientificExpression('sin(pi/6)', 'RAD')), '0.5');
  assert.equal(formatCalcNumber(evaluateScientificExpression('cos(pi)', 'RAD')), '-1');
});

test('supports logarithmic, exponential, hyperbolic, and root functions', () => {
  assert.equal(formatCalcNumber(evaluateScientificExpression('log(1000)')), '3');
  assert.equal(formatCalcNumber(evaluateScientificExpression('log2(64)')), '6');
  assert.equal(formatCalcNumber(evaluateScientificExpression('ln(e)')), '1');
  assert.equal(formatCalcNumber(evaluateScientificExpression('sqrt(144)')), '12');
  assert.equal(formatCalcNumber(evaluateScientificExpression('cbrt(27)')), '3');
  assert.equal(formatCalcNumber(evaluateScientificExpression('pow10(3)')), '1000');
  assert.equal(formatCalcNumber(evaluateScientificExpression('sinh(0)')), '0');
  assert.equal(formatCalcNumber(evaluateScientificExpression('cosh(0)')), '1');
});

test('throws domain and zero-division errors instead of returning NaN', () => {
  assert.throws(() => evaluateScientificExpression('10/0'));
  assert.throws(() => evaluateScientificExpression('tan(90)', 'DEG'));
  assert.throws(() => evaluateScientificExpression('sqrt(-4)'));
  assert.throws(() => evaluateScientificExpression('ln(0)'));
  assert.throws(() => evaluateScientificExpression('(-1)!'));
});
