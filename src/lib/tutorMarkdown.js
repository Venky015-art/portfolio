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
  const syntax = /\*\*[^*\n]+\*\*|__[^_\n]+__|`[^`\n]+`|\*[^*\n]+\*|_[^_\n]+_/g;
  let cursor = 0;
  let match;

  while ((match = syntax.exec(text))) {
    if (match.index > cursor) tokens.push({ type: 'text', value: text.slice(cursor, match.index) });
    const value = match[0];
    if (value.startsWith('**') || value.startsWith('__')) {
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
