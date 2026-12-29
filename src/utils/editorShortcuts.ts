export interface EditorEditResult {
  value: string;
  selectionStart: number;
  selectionEnd: number;
}

function getSelectedLineRange(text: string, start: number, end: number) {
  const lineStart = text.lastIndexOf('\n', start - 1) + 1;
  // 선택 끝이 줄 맨 앞('\n' 직후)이고 여러 줄 선택인 경우 마지막 빈 줄 제외
  const adjustedEnd = end > start && text[end - 1] === '\n' ? end - 1 : end;
  const nextNewline = text.indexOf('\n', adjustedEnd);
  const lineEnd = nextNewline === -1 ? text.length : nextNewline;
  return { lineStart, lineEnd };
}

export function handleTabIndent(
  text: string,
  start: number,
  end: number,
  isShift: boolean
): EditorEditResult {
  const isMultiLine = text.slice(start, end).includes('\n');

  // 단일 커서 + 일반 Tab: 4칸 공백 삽입
  if (!isShift && !isMultiLine && start === end) {
    const value = text.slice(0, start) + '    ' + text.slice(end);
    return { value, selectionStart: start + 4, selectionEnd: start + 4 };
  }

  const { lineStart, lineEnd } = getSelectedLineRange(text, start, end);
  const block = text.slice(lineStart, lineEnd);
  const lines = block.split('\n');

  if (!isShift) {
    // 선택된 모든 줄 앞에 4칸 추가
    const indented = lines.map((l) => '    ' + l).join('\n');
    const value = text.slice(0, lineStart) + indented + text.slice(lineEnd);
    return {
      value,
      selectionStart: start + 4,
      selectionEnd: end + lines.length * 4,
    };
  } else {
    // Shift+Tab: 각 줄 앞 공백 최대 4칸(또는 탭 1개) 제거
    let firstRemoved = 0;
    let totalRemoved = 0;
    const outdented = lines
      .map((line, idx) => {
        let removeCount = 0;
        if (line.startsWith('\t')) {
          removeCount = 1;
        } else {
          const m = line.match(/^ {1,4}/);
          if (m) removeCount = m[0].length;
        }
        if (idx === 0) firstRemoved = removeCount;
        totalRemoved += removeCount;
        return line.slice(removeCount);
      })
      .join('\n');

    const value = text.slice(0, lineStart) + outdented + text.slice(lineEnd);
    const nextStart = Math.max(lineStart, start - firstRemoved);
    const nextEnd = Math.max(nextStart, end - totalRemoved);
    return { value, selectionStart: nextStart, selectionEnd: nextEnd };
  }
}

export function handleToggleLineComment(
  text: string,
  start: number,
  end: number
): EditorEditResult {
  const { lineStart, lineEnd } = getSelectedLineRange(text, start, end);
  const block = text.slice(lineStart, lineEnd);
  const lines = block.split('\n');

  const nonEmptyLines = lines.filter((l) => l.trim().length > 0);
  const allCommented =
    nonEmptyLines.length > 0 && nonEmptyLines.every((l) => /^\s*\/\//.test(l));

  let firstDelta = 0;
  let totalDelta = 0;

  const transformed = lines
    .map((line, idx) => {
      if (allCommented) {
        // 주석 해제: // 뒤 공백 1칸까지 제거
        const match = line.match(/^(\s*)\/\/ ?/);
        if (!match) return line;
        const removed = match[0].length - match[1].length;
        if (idx === 0) firstDelta = -removed;
        totalDelta -= removed;
        return match[1] + line.slice(match[0].length);
      } else {
        if (line.trim().length === 0) return line;
        const indentMatch = line.match(/^(\s*)/);
        const indent = indentMatch ? indentMatch[1] : '';
        if (idx === 0) firstDelta = 3;
        totalDelta += 3;
        return indent + '// ' + line.slice(indent.length);
      }
    })
    .join('\n');

  const value = text.slice(0, lineStart) + transformed + text.slice(lineEnd);
  const nextStart = Math.max(lineStart, start + firstDelta);
  const nextEnd = Math.max(nextStart, end + totalDelta);
  return { value, selectionStart: nextStart, selectionEnd: nextEnd };
}

export function handleDuplicateLine(
  text: string,
  start: number,
  end: number
): EditorEditResult {
  const { lineStart, lineEnd } = getSelectedLineRange(text, start, end);
  const block = text.slice(lineStart, lineEnd);
  const insertion = '\n' + block;
  const value = text.slice(0, lineEnd) + insertion + text.slice(lineEnd);
  const shift = insertion.length;
  return { value, selectionStart: start + shift, selectionEnd: end + shift };
}

export function handleDeleteLine(
  text: string,
  start: number,
  end: number
): EditorEditResult {
  const { lineStart, lineEnd } = getSelectedLineRange(text, start, end);
  let delStart = lineStart;
  let delEnd = lineEnd;
  if (delEnd < text.length && text[delEnd] === '\n') {
    delEnd += 1;
  } else if (delStart > 0 && text[delStart - 1] === '\n') {
    delStart -= 1;
  }
  const value = text.slice(0, delStart) + text.slice(delEnd);
  const cursor = Math.min(lineStart, value.length);
  return { value, selectionStart: cursor, selectionEnd: cursor };
}

export function handleMoveLine(
  text: string,
  start: number,
  end: number,
  direction: 'up' | 'down'
): EditorEditResult | null {
  const { lineStart, lineEnd } = getSelectedLineRange(text, start, end);
  const block = text.slice(lineStart, lineEnd);

  if (direction === 'up') {
    if (lineStart === 0) return null;
    const prevLineStart = text.lastIndexOf('\n', lineStart - 2) + 1;
    const prevLine = text.slice(prevLineStart, lineStart - 1);
    const value =
      text.slice(0, prevLineStart) + block + '\n' + prevLine + text.slice(lineEnd);
    const delta = -(prevLine.length + 1);
    return { value, selectionStart: start + delta, selectionEnd: end + delta };
  } else {
    if (lineEnd >= text.length) return null;
    const nextLineStart = lineEnd + 1;
    const nextNewline = text.indexOf('\n', nextLineStart);
    const nextLineEnd = nextNewline === -1 ? text.length : nextNewline;
    const nextLine = text.slice(nextLineStart, nextLineEnd);
    const value =
      text.slice(0, lineStart) + nextLine + '\n' + block + text.slice(nextLineEnd);
    const delta = nextLine.length + 1;
    return { value, selectionStart: start + delta, selectionEnd: end + delta };
  }
}

export function handleSmartEnter(
  text: string,
  start: number,
  end: number
): EditorEditResult {
  const lineStart = text.lastIndexOf('\n', start - 1) + 1;
  const currentLine = text.slice(lineStart, start);
  const baseIndent = (currentLine.match(/^\s*/) || [''])[0];
  const afterChar = text[end] || '';

  // `{|}` 사이에서 Enter 누르면 중간 줄 자동 들여쓰기 + 닫는 괄호 정렬
  if (currentLine.trimEnd().endsWith('{') && afterChar === '}') {
    const inner = '\n' + baseIndent + '    ';
    const closing = '\n' + baseIndent;
    const value = text.slice(0, start) + inner + closing + text.slice(end);
    const cursor = start + inner.length;
    return { value, selectionStart: cursor, selectionEnd: cursor };
  }

  const extraIndent = currentLine.trimEnd().endsWith('{') ? '    ' : '';
  const insertion = '\n' + baseIndent + extraIndent;
  const value = text.slice(0, start) + insertion + text.slice(end);
  const cursor = start + insertion.length;
  return { value, selectionStart: cursor, selectionEnd: cursor };
}

const AUTO_PAIRS: Record<string, string> = {
  '{': '}',
  '(': ')',
  '[': ']',
  '"': '"',
  "'": "'",
};

const CLOSING_CHARS = new Set(['}', ')', ']', '"', "'"]);

export function handleAutoCloseChar(
  text: string,
  start: number,
  end: number,
  key: string
): EditorEditResult | null {
  const nextChar = text[end] || '';

  // 이미 바로 뒤에 같은 닫는 문자/따옴표가 있으면 중복 삽입 대신 커서만 1칸 이동
  if (start === end && CLOSING_CHARS.has(key) && nextChar === key) {
    if (key === '"' || key === "'" || !AUTO_PAIRS[key]) {
      return { value: text, selectionStart: start + 1, selectionEnd: start + 1 };
    }
  }

  const closeChar = AUTO_PAIRS[key];
  if (!closeChar) return null;

  // 드래그 선택 상태이면 선택한 텍스트를 쌍으로 감싸기
  if (start !== end) {
    const selected = text.slice(start, end);
    const value = text.slice(0, start) + key + selected + closeChar + text.slice(end);
    return { value, selectionStart: start + 1, selectionEnd: end + 1 };
  }

  // 따옴표의 경우 바로 앞에 영문/숫자가 붙어 있으면 자동 닫기 생략
  if ((key === '"' || key === "'") && /[A-Za-z0-9_]/.test(text[start - 1] || '')) {
    return null;
  }

  // 여는 괄호 뒤가 영문/숫자 바로 앞이면 자동 닫기 생략 (단어 중간 수정 방해 방지)
  if (key !== '{' && /[A-Za-z0-9_]/.test(nextChar)) {
    return null;
  }

  const value = text.slice(0, start) + key + closeChar + text.slice(end);
  return { value, selectionStart: start + 1, selectionEnd: start + 1 };
}

export function handlePairBackspace(
  text: string,
  start: number,
  end: number
): EditorEditResult | null {
  if (start !== end || start === 0) return null;
  const prev = text[start - 1];
  const next = text[start];
  if (AUTO_PAIRS[prev] && AUTO_PAIRS[prev] === next) {
    const value = text.slice(0, start - 1) + text.slice(start + 1);
    return { value, selectionStart: start - 1, selectionEnd: start - 1 };
  }
  return null;
}

