const CS_KEYWORDS = new Set([
  'abstract', 'as', 'async', 'await', 'base', 'bool', 'break', 'byte', 'case',
  'catch', 'char', 'checked', 'class', 'const', 'continue', 'decimal', 'default',
  'delegate', 'do', 'double', 'else', 'enum', 'event', 'explicit', 'extern',
  'false', 'finally', 'fixed', 'float', 'for', 'foreach', 'goto', 'if',
  'implicit', 'in', 'int', 'interface', 'internal', 'is', 'lock', 'long',
  'namespace', 'new', 'null', 'object', 'operator', 'out', 'override', 'params',
  'private', 'protected', 'public', 'readonly', 'ref', 'return', 'sbyte',
  'sealed', 'short', 'sizeof', 'stackalloc', 'static', 'string', 'struct',
  'switch', 'this', 'throw', 'true', 'try', 'typeof', 'uint', 'ulong',
  'unchecked', 'unsafe', 'ushort', 'using', 'var', 'virtual', 'void',
  'volatile', 'while', 'yield',
]);

const CS_BUILTIN_TYPES = new Set([
  'Console', 'Math', 'Array', 'String', 'Int32', 'Int64', 'Convert',
  'List', 'Dictionary', 'HashSet', 'Queue', 'Stack', 'LinkedList',
  'PriorityQueue', 'SortedSet', 'SortedDictionary', 'StringBuilder',
  'Enumerable', 'Tuple', 'KeyValuePair', 'Exception', 'Solution', 'System',
  'Collections', 'Generic', 'Linq', 'Text',
]);

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// 단일 패스 토크나이저 (주석/문자열 내부가 키워드로 오인되지 않도록 정확히 분리)
const TOKEN_REGEX =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|\$@?"(?:""|[^"])*"|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#\w+|\b\d+(?:\.\d+)?[fFdDmMlLuU]*\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

export function highlightCSharp(code: string): string {
  let result = '';
  let lastIndex = 0;

  TOKEN_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = TOKEN_REGEX.exec(code)) !== null) {
    if (match.index > lastIndex) {
      result += escapeHtml(code.slice(lastIndex, match.index));
    }

    const token = match[0];
    const escaped = escapeHtml(token);

    if (token.startsWith('//') || token.startsWith('/*')) {
      result += `<span class="tok-comment">${escaped}</span>`;
    } else if (
      token.startsWith('"') ||
      token.startsWith('@"') ||
      token.startsWith('$"') ||
      token.startsWith('$@"') ||
      token.startsWith("'")
    ) {
      result += `<span class="tok-string">${escaped}</span>`;
    } else if (token.startsWith('#')) {
      result += `<span class="tok-preproc">${escaped}</span>`;
    } else if (/^\d/.test(token)) {
      result += `<span class="tok-number">${escaped}</span>`;
    } else if (CS_KEYWORDS.has(token)) {
      result += `<span class="tok-keyword">${escaped}</span>`;
    } else if (CS_BUILTIN_TYPES.has(token) || /^[A-Z][A-Za-z0-9_]*$/.test(token)) {
      result += `<span class="tok-type">${escaped}</span>`;
    } else {
      // 바로 뒤에 '('가 오면 메서드 호출로 강조
      const nextChar = code[TOKEN_REGEX.lastIndex];
      if (nextChar === '(') {
        result += `<span class="tok-func">${escaped}</span>`;
      } else {
        result += escaped;
      }
    }

    lastIndex = TOKEN_REGEX.lastIndex;
  }

  if (lastIndex < code.length) {
    result += escapeHtml(code.slice(lastIndex));
  }

  // 마지막 줄바꿈 높이 일치용 공백
  if (code.endsWith('\n') || code.length === 0) {
    result += ' ';
  }

  return result;
}
