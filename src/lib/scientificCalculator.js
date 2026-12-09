const FUNC_NAMES = new Set([
  'sin', 'cos', 'tan', 'asin', 'acos', 'atan',
  'sinh', 'cosh', 'tanh', 'asinh', 'acosh', 'atanh',
  'ln', 'log', 'log2', 'sqrt', 'cbrt', 'abs', 'exp', 'pow10', 'fact',
]);

function factorial(value) {
  if (!Number.isInteger(value) || value < 0 || value > 170) {
    throw new Error('Invalid factorial');
  }
  let result = 1;
  for (let i = 2; i <= value; i += 1) result *= i;
  return result;
}

export function formatCalcNumber(value) {
  if (!Number.isFinite(value)) return 'Error';
  const normalized = Math.abs(value) < 1e-12 ? 0 : value;
  const rounded = Number(normalized.toPrecision(12));
  if (Math.abs(rounded) >= 1e12 || (rounded !== 0 && Math.abs(rounded) < 1e-8)) {
    return rounded.toExponential(8).replace(/\.?0+e/, 'e');
  }
  return String(rounded);
}

function tokenize(raw) {
  const input = String(raw || '')
    .replaceAll('×', '*')
    .replaceAll('÷', '/')
    .replaceAll('−', '-')
    .replaceAll('π', 'pi')
    .replaceAll('√', 'sqrt')
    .trim();

  if (!input) return [];

  const tokens = [];
  let i = 0;

  while (i < input.length) {
    const ch = input[i];
    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }

    if (/\d/.test(ch) || (ch === '.' && /\d/.test(input[i + 1] || ''))) {
      let numStr = ch;
      i += 1;
      while (i < input.length && /[\d.]/.test(input[i])) {
        numStr += input[i];
        i += 1;
      }
      if ((input[i] === 'e' || input[i] === 'E') && (/[+-]?\d/.test(input.slice(i + 1, i + 3)))) {
        numStr += input[i];
        i += 1;
        if (input[i] === '+' || input[i] === '-') {
          numStr += input[i];
          i += 1;
        }
        while (i < input.length && /\d/.test(input[i])) {
          numStr += input[i];
          i += 1;
        }
      }
      const parsed = Number(numStr);
      if (Number.isNaN(parsed)) throw new Error('Invalid number');
      tokens.push({ type: 'number', value: parsed });
      continue;
    }

    if (/[a-zA-Z]/.test(ch)) {
      let ident = ch;
      i += 1;
      while (i < input.length && /[a-zA-Z0-9]/.test(input[i])) {
        ident += input[i];
        i += 1;
      }
      const lower = ident.toLowerCase();
      if (lower === 'pi') {
        tokens.push({ type: 'number', value: Math.PI });
      } else if (lower === 'e') {
        tokens.push({ type: 'number', value: Math.E });
      } else if (lower === 'mod') {
        tokens.push({ type: 'op', value: '%' });
      } else if (FUNC_NAMES.has(lower)) {
        tokens.push({ type: 'func', value: lower });
      } else {
        throw new Error(`Unknown symbol: ${ident}`);
      }
      continue;
    }

    if (ch === '!') {
      tokens.push({ type: 'postfix', value: '!' });
      i += 1;
      continue;
    }

    if ('+-*/%^()'.includes(ch)) {
      tokens.push({ type: ch === '(' || ch === ')' ? 'paren' : 'op', value: ch });
      i += 1;
      continue;
    }

    throw new Error(`Unexpected character: ${ch}`);
  }

  // Insert implicit multiplication between adjacent value/paren/func tokens where appropriate
  const expanded = [];
  for (let idx = 0; idx < tokens.length; idx += 1) {
    const curr = tokens[idx];
    const prev = expanded[expanded.length - 1];
    if (prev) {
      const prevIsValue = prev.type === 'number' || (prev.type === 'paren' && prev.value === ')') || prev.type === 'postfix';
      const currStartsValue = curr.type === 'number' || curr.type === 'func' || (curr.type === 'paren' && curr.value === '(');
      if (prevIsValue && currStartsValue) {
        expanded.push({ type: 'op', value: '*' });
      }
    }
    expanded.push(curr);
  }
  return expanded;
}

export function evaluateScientificExpression(expression, angleUnit = 'DEG') {
  const tokens = tokenize(expression);
  if (!tokens.length) throw new Error('Empty expression');

  let openParens = 0;
  tokens.forEach((token) => {
    if (token.type === 'paren' && token.value === '(') openParens += 1;
    if (token.type === 'paren' && token.value === ')') openParens = Math.max(0, openParens - 1);
  });
  for (let i = 0; i < openParens; i += 1) {
    tokens.push({ type: 'paren', value: ')' });
  }

  let cursor = 0;
  const peek = () => tokens[cursor];
  const consume = () => {
    const item = tokens[cursor];
    cursor += 1;
    return item;
  };

  const toRadians = (value) => (angleUnit === 'DEG' ? (value * Math.PI) / 180 : value);
  const fromRadians = (value) => (angleUnit === 'DEG' ? (value * 180) / Math.PI : value);

  function applyFunc(name, arg) {
    switch (name) {
      case 'sin': return Math.sin(toRadians(arg));
      case 'cos': return Math.cos(toRadians(arg));
      case 'tan': {
        if (angleUnit === 'DEG' && Math.abs(((arg % 180) + 180) % 180 - 90) < 1e-9) {
          throw new Error('Undefined tan');
        }
        return Math.tan(toRadians(arg));
      }
      case 'asin': {
        if (arg < -1 || arg > 1) throw new Error('Domain error');
        return fromRadians(Math.asin(arg));
      }
      case 'acos': {
        if (arg < -1 || arg > 1) throw new Error('Domain error');
        return fromRadians(Math.acos(arg));
      }
      case 'atan': return fromRadians(Math.atan(arg));
      case 'sinh': return Math.sinh(arg);
      case 'cosh': return Math.cosh(arg);
      case 'tanh': return Math.tanh(arg);
      case 'asinh': return Math.asinh(arg);
      case 'acosh': {
        if (arg < 1) throw new Error('Domain error');
        return Math.acosh(arg);
      }
      case 'atanh': {
        if (arg <= -1 || arg >= 1) throw new Error('Domain error');
        return Math.atanh(arg);
      }
      case 'ln': {
        if (arg <= 0) throw new Error('Domain error');
        return Math.log(arg);
      }
      case 'log': {
        if (arg <= 0) throw new Error('Domain error');
        return Math.log10(arg);
      }
      case 'log2': {
        if (arg <= 0) throw new Error('Domain error');
        return Math.log2(arg);
      }
      case 'sqrt': {
        if (arg < 0) throw new Error('Domain error');
        return Math.sqrt(arg);
      }
      case 'cbrt': return Math.cbrt(arg);
      case 'abs': return Math.abs(arg);
      case 'exp': return Math.exp(arg);
      case 'pow10': return 10 ** arg;
      case 'fact': return factorial(arg);
      default: throw new Error(`Unsupported function: ${name}`);
    }
  }

  function parseExpression() {
    let value = parseTerm();
    while (peek()?.type === 'op' && (peek().value === '+' || peek().value === '-')) {
      const op = consume().value;
      const right = parseTerm();
      value = op === '+' ? value + right : value - right;
    }
    return value;
  }

  function parseTerm() {
    let value = parsePower();
    while (peek()?.type === 'op' && (peek().value === '*' || peek().value === '/' || peek().value === '%')) {
      const op = consume().value;
      const right = parsePower();
      if (op === '*') value *= right;
      else if (op === '/') {
        if (right === 0) throw new Error('Division by zero');
        value /= right;
      } else {
        if (right === 0) throw new Error('Modulo by zero');
        value %= right;
      }
    }
    return value;
  }

  function parsePower() {
    let base = parseUnary();
    if (peek()?.type === 'op' && peek().value === '^') {
      consume();
      const exponent = parsePower();
      base = base ** exponent;
    }
    return base;
  }

  function parseUnary() {
    if (peek()?.type === 'op' && peek().value === '+') {
      consume();
      return parseUnary();
    }
    if (peek()?.type === 'op' && peek().value === '-') {
      consume();
      return -parseUnary();
    }
    return parsePostfix();
  }

  function parsePostfix() {
    let value = parsePrimary();
    while (peek()?.type === 'postfix' && peek().value === '!') {
      consume();
      value = factorial(value);
    }
    return value;
  }

  function parsePrimary() {
    const token = peek();
    if (!token) throw new Error('Unexpected end of expression');

    if (token.type === 'number') {
      consume();
      return token.value;
    }

    if (token.type === 'func') {
      const funcName = consume().value;
      if (peek()?.type === 'paren' && peek().value === '(') {
        consume();
        const arg = parseExpression();
        if (peek()?.type !== 'paren' || peek().value !== ')') {
          throw new Error('Missing closing parenthesis');
        }
        consume();
        return applyFunc(funcName, arg);
      }
      return applyFunc(funcName, parseUnary());
    }

    if (token.type === 'paren' && token.value === '(') {
      consume();
      const inner = parseExpression();
      if (peek()?.type !== 'paren' || peek().value !== ')') {
        throw new Error('Missing closing parenthesis');
      }
      consume();
      return inner;
    }

    throw new Error('Malformed expression');
  }

  const result = parseExpression();
  if (cursor < tokens.length || !Number.isFinite(result)) {
    throw new Error('Invalid expression');
  }
  return result;
}
