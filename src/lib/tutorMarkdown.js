export function normalizeTutorMarkdown(value) {
  return String(value ?? '')
    .replace(/\r\n?/g, '\n')
    .replace(/\\([*_`#>])/g, '$1')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .trim();
}

export function tokenizeTutorInline(value) {
  const text = String(value ?? '');
  const tokens = [];
  const syntax = /\$\$([^$\n]+)\$\$|\$([^$\n]+)\$|\*\*[^*\n]+\*\*|__[^_\n]+__|`[^`\n]+`|\*[^*\n]+\*|_[^_\n]+_/g;
  let cursor = 0;
  let match;

  while ((match = syntax.exec(text))) {
    if (match.index > cursor) tokens.push({ type: 'text', value: text.slice(cursor, match.index) });
    const value = match[0];
    if (value.startsWith('$$') || value.startsWith('$')) {
      tokens.push({ type: 'math', value: match[1] ?? match[2] });
    } else if (value.startsWith('**') || value.startsWith('__')) {
      tokens.push({ type: 'strong', value: value.slice(2, -2) });
    } else if (value.startsWith('`')) {
      tokens.push({ type: 'code', value: value.slice(1, -1) });
    } else {
      const inner = value.slice(1, -1);
      if (inner.trim() !== inner) tokens.push({ type: 'text', value });
      else tokens.push({ type: 'emphasis', value: inner });
    }
    cursor = syntax.lastIndex;
  }

  if (cursor < text.length) tokens.push({ type: 'text', value: text.slice(cursor) });
  return tokens;
}

const greekSymbols = {
  alpha: 'α', beta: 'β', Delta: 'Δ', delta: 'δ', epsilon: 'ε', theta: 'θ',
  lambda: 'λ', mu: 'μ', pi: 'π', rho: 'ρ', sigma: 'σ', omega: 'ω', Omega: 'Ω',
  propto: '∝', cdot: '·', times: '×', div: '÷', pm: '±', le: '≤', leq: '≤', ge: '≥', geq: '≥',
  neq: '≠', approx: '≈', infty: '∞',
};
const subscriptSymbols = { '0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉','+':'₊','-':'₋','=':'₌','(':'₍',')':'₎','a':'ₐ','e':'ₑ','h':'ₕ','i':'ᵢ','j':'ⱼ','k':'ₖ','l':'ₗ','m':'ₘ','n':'ₙ','o':'ₒ','p':'ₚ','r':'ᵣ','s':'ₛ','t':'ₜ','u':'ᵤ','v':'ᵥ','x':'ₓ' };
const superscriptSymbols = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','+':'⁺','-':'⁻','=':'⁼','(':'⁽',')':'⁾','i':'ⁱ','n':'ⁿ','x':'ˣ' };

function convertScript(value, symbols) {
  return Array.from(value, (character) => symbols[character] || character).join('');
}

export function formatTutorMath(value) {
  return String(value ?? '')
    .replace(/\\(?:mathrm|mathbf|mathit|operatorname|text)\{([^{}]*)\}/g, '$1')
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)')
    .replace(/\\sqrt\{([^{}]+)\}/g, '√($1)')
    .replace(/\\(?:left|right)\b/g, '')
    .replace(/\\[,;!]/g, ' ')
    .replace(/\\quad\b/g, ' ')
    .replace(/\\([A-Za-z]+)/g, (_, name) => greekSymbols[name] || name)
    .replace(/_\{([^{}]+)\}/g, (_, suffix) => convertScript(suffix, subscriptSymbols))
    .replace(/\^\{([^{}]+)\}/g, (_, suffix) => convertScript(suffix, superscriptSymbols))
    .replace(/_([A-Za-z0-9])/g, (_, suffix) => convertScript(suffix, subscriptSymbols))
    .replace(/\^([A-Za-z0-9])/g, (_, suffix) => convertScript(suffix, superscriptSymbols))
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function isBlockStart(line) {
  return /^(?:\s{0,3}#{1,4}\s+|\s{0,3}(?:[-+*])\s+|\s{0,3}\d+[.)]\s+|\s{0,3}>\s?|\s{0,3}```|\s{0,3}(?:-{3,}|_{3,}|\*{3,})\s*$)/.test(line);
}

export function parseTutorMarkdown(value) {
  const lines = normalizeTutorMarkdown(value).split('\n');
  const blocks = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    const trimmed = line.trim();
    if (!trimmed || /^(?:-{3,}|_{3,}|\*{3,})$/.test(trimmed)) { index += 1; continue; }

    const displayMath = trimmed.match(/^\$\$(.*?)\$\$$/);
    if (displayMath) {
      blocks.push({ type: 'math-block', value: displayMath[1] });
      index += 1;
      continue;
    }

    if (trimmed === '$$') {
      index += 1;
      const expression = [];
      while (index < lines.length && lines[index].trim() !== '$$') expression.push(lines[index++]);
      if (index < lines.length) index += 1;
      blocks.push({ type: 'math-block', value: expression.join(' ').trim() });
      continue;
    }

    const fence = trimmed.match(/^```(?:[\w+-]+)?\s*$/);
    if (fence) {
      index += 1;
      const code = [];
      while (index < lines.length && !/^\s*```\s*$/.test(lines[index])) code.push(lines[index++]);
      if (index < lines.length) index += 1;
      blocks.push({ type: 'code-block', value: code.join('\n') });
      continue;
    }

    const heading = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      blocks.push({ type: 'heading', level: heading[1].length, value: heading[2] });
      index += 1;
      continue;
    }

    const ordered = trimmed.match(/^\d+[.)]\s+(.+)$/);
    const unordered = trimmed.match(/^[-+*]\s+(.+)$/);
    if (ordered || unordered) {
      const type = ordered ? 'ordered-list' : 'unordered-list';
      const items = [];
      while (index < lines.length) {
        const current = lines[index].trim();
        const item = type === 'ordered-list' ? current.match(/^\d+[.)]\s+(.+)$/) : current.match(/^[-+*]\s+(.+)$/);
        if (!item) break;
        items.push(item[1]);
        index += 1;
      }
      blocks.push({ type, items });
      continue;
    }

    if (/^>\s?/.test(trimmed)) {
      const quote = [];
      while (index < lines.length && /^\s{0,3}>/.test(lines[index])) quote.push(lines[index++].replace(/^\s{0,3}>\s?/, ''));
      blocks.push({ type: 'blockquote', lines: quote });
      continue;
    }

    const paragraph = [line];
    index += 1;
    while (index < lines.length && lines[index].trim() && !isBlockStart(lines[index])) paragraph.push(lines[index++]);
    blocks.push({ type: 'paragraph', lines: paragraph });
  }

  return blocks;
}
