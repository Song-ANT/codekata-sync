export interface CompletionItem {
  label: string;
  insertText: string;
  kind: 'keyword' | 'type' | 'method' | 'linq' | 'snippet' | 'var';
  detail: string;
}

const GENERAL_ITEMS: CompletionItem[] = [
  // 자주 쓰는 컬렉션 & 타입
  { label: 'List<>', insertText: 'List<>', kind: 'type', detail: '동적 배열 컬렉션' },
  { label: 'Dictionary<,>', insertText: 'Dictionary<, >', kind: 'type', detail: '해시 맵 (Key-Value)' },
  { label: 'HashSet<>', insertText: 'HashSet<>', kind: 'type', detail: '중복 제거 집합 O(1)' },
  { label: 'Queue<>', insertText: 'Queue<>', kind: 'type', detail: 'FIFO 큐 (BFS 필수)' },
  { label: 'Stack<>', insertText: 'Stack<>', kind: 'type', detail: 'LIFO 스택' },
  { label: 'PriorityQueue<,>', insertText: 'PriorityQueue<, >', kind: 'type', detail: '우선순위 큐 (최소 힙)' },
  { label: 'StringBuilder', insertText: 'StringBuilder', kind: 'type', detail: '고속 문자열 조립' },
  { label: 'Console', insertText: 'Console', kind: 'type', detail: '표준 입출력' },
  { label: 'Math', insertText: 'Math', kind: 'type', detail: '수학 함수 (Max, Min, Abs 등)' },
  { label: 'Array', insertText: 'Array', kind: 'type', detail: '배열 유틸 (Sort, Reverse 등)' },
  { label: 'Convert', insertText: 'Convert', kind: 'type', detail: '형변환 유틸' },
  { label: 'Enumerable', insertText: 'Enumerable', kind: 'type', detail: 'LINQ 시퀀스 생성 (Range 등)' },
  // using 스니펫
  { label: 'using System.Collections.Generic;', insertText: 'using System.Collections.Generic;', kind: 'snippet', detail: 'List/Dictionary/Queue/Stack' },
  { label: 'using System.Linq;', insertText: 'using System.Linq;', kind: 'snippet', detail: 'LINQ 확장 메서드' },
  { label: 'using System.Text;', insertText: 'using System.Text;', kind: 'snippet', detail: 'StringBuilder' },
  // 키워드
  { label: 'return', insertText: 'return ', kind: 'keyword', detail: '값 반환' },
  { label: 'foreach', insertText: 'foreach (var item in )', kind: 'keyword', detail: '컬렉션 순회' },
  { label: 'while', insertText: 'while ()', kind: 'keyword', detail: '조건 반복문' },
  { label: 'string', insertText: 'string', kind: 'keyword', detail: '문자열 타입' },
  { label: 'double', insertText: 'double', kind: 'keyword', detail: '실수 타입' },
  { label: 'long', insertText: 'long', kind: 'keyword', detail: '64비트 정수 (오버플로우 방지)' },
  { label: 'bool', insertText: 'bool', kind: 'keyword', detail: '논리 타입' },
  { label: 'public', insertText: 'public ', kind: 'keyword', detail: '접근 제한자' },
  { label: 'private', insertText: 'private ', kind: 'keyword', detail: '접근 제한자' },
  { label: 'continue', insertText: 'continue;', kind: 'keyword', detail: '다음 반복으로 이동' },
  { label: 'break', insertText: 'break;', kind: 'keyword', detail: '반복문 탈출' },
];

const MEMBER_ITEMS: CompletionItem[] = [
  // 공통 속성/메서드
  { label: 'Length', insertText: 'Length', kind: 'method', detail: '배열 / 문자열 길이' },
  { label: 'Count', insertText: 'Count', kind: 'method', detail: 'List / Dictionary / Queue 원소 개수' },
  { label: 'Add', insertText: 'Add()', kind: 'method', detail: '원소 추가 (List / HashSet / Dictionary)' },
  { label: 'Remove', insertText: 'Remove()', kind: 'method', detail: '특정 값/키 제거' },
  { label: 'RemoveAt', insertText: 'RemoveAt()', kind: 'method', detail: '인덱스로 제거' },
  { label: 'Contains', insertText: 'Contains()', kind: 'method', detail: '포함 여부 확인' },
  { label: 'ContainsKey', insertText: 'ContainsKey()', kind: 'method', detail: 'Dictionary 키 존재 여부' },
  { label: 'TryGetValue', insertText: 'TryGetValue(, out var val)', kind: 'method', detail: 'Dictionary 안전 조회' },
  { label: 'Clear', insertText: 'Clear()', kind: 'method', detail: '모든 원소 비우기' },
  { label: 'ToArray', insertText: 'ToArray()', kind: 'linq', detail: '배열로 변환' },
  { label: 'ToList', insertText: 'ToList()', kind: 'linq', detail: 'List<T>로 변환' },
  { label: 'ToString', insertText: 'ToString()', kind: 'method', detail: '문자열로 변환' },
  // 문자열
  { label: 'Substring', insertText: 'Substring()', kind: 'method', detail: '부분 문자열 추출 (start, len)' },
  { label: 'Split', insertText: 'Split()', kind: 'method', detail: '구분자로 문자열 분리' },
  { label: 'Replace', insertText: 'Replace()', kind: 'method', detail: '문자열 치환' },
  { label: 'Trim', insertText: 'Trim()', kind: 'method', detail: '양쪽 공백 제거' },
  { label: 'ToUpper', insertText: 'ToUpper()', kind: 'method', detail: '대문자로 변환' },
  { label: 'ToLower', insertText: 'ToLower()', kind: 'method', detail: '소문자로 변환' },
  { label: 'ToCharArray', insertText: 'ToCharArray()', kind: 'method', detail: 'char[] 배열로 변환' },
  { label: 'StartsWith', insertText: 'StartsWith()', kind: 'method', detail: '특정 접두사 시작 여부' },
  { label: 'EndsWith', insertText: 'EndsWith()', kind: 'method', detail: '특정 접미사 끝남 여부' },
  { label: 'IndexOf', insertText: 'IndexOf()', kind: 'method', detail: '첫 등장 인덱스 (-1이면 없음)' },
  { label: 'Join', insertText: 'Join("", )', kind: 'method', detail: 'string.Join 배열을 문자열로 합치기' },
  // StringBuilder
  { label: 'Append', insertText: 'Append()', kind: 'method', detail: 'StringBuilder 뒤에 추가' },
  { label: 'AppendLine', insertText: 'AppendLine()', kind: 'method', detail: 'StringBuilder 줄바꿈 포함 추가' },
  // Queue / Stack / PriorityQueue
  { label: 'Enqueue', insertText: 'Enqueue()', kind: 'method', detail: 'Queue / PriorityQueue 삽입' },
  { label: 'Dequeue', insertText: 'Dequeue()', kind: 'method', detail: 'Queue / PriorityQueue 꺼내기' },
  { label: 'Push', insertText: 'Push()', kind: 'method', detail: 'Stack 삽입' },
  { label: 'Pop', insertText: 'Pop()', kind: 'method', detail: 'Stack 꺼내기' },
  { label: 'Peek', insertText: 'Peek()', kind: 'method', detail: '맨 앞/위 원소 확인 (제거 X)' },
  // LINQ
  { label: 'Select', insertText: 'Select(x => )', kind: 'linq', detail: '각 원소 변환 (Map)' },
  { label: 'Where', insertText: 'Where(x => )', kind: 'linq', detail: '조건 필터링 (Filter)' },
  { label: 'OrderBy', insertText: 'OrderBy(x => x)', kind: 'linq', detail: '오름차순 정렬' },
  { label: 'OrderByDescending', insertText: 'OrderByDescending(x => x)', kind: 'linq', detail: '내림차순 정렬' },
  { label: 'ThenBy', insertText: 'ThenBy(x => x)', kind: 'linq', detail: '2차 정렬 기준' },
  { label: 'Sum', insertText: 'Sum()', kind: 'linq', detail: '합계' },
  { label: 'Average', insertText: 'Average()', kind: 'linq', detail: '평균' },
  { label: 'Max', insertText: 'Max()', kind: 'linq', detail: '최댓값 (LINQ / Math.Max)' },
  { label: 'Min', insertText: 'Min()', kind: 'linq', detail: '최솟값 (LINQ / Math.Min)' },
  { label: 'Distinct', insertText: 'Distinct()', kind: 'linq', detail: '중복 제거' },
  { label: 'Reverse', insertText: 'Reverse()', kind: 'linq', detail: '순서 뒤집기' },
  { label: 'Skip', insertText: 'Skip()', kind: 'linq', detail: '앞 n개 건너뛰기' },
  { label: 'Take', insertText: 'Take()', kind: 'linq', detail: '앞 n개 가져오기' },
  { label: 'Any', insertText: 'Any(x => )', kind: 'linq', detail: '조건 만족 원소 존재 여부' },
  { label: 'All', insertText: 'All(x => )', kind: 'linq', detail: '모든 원소 조건 만족 여부' },
  { label: 'First', insertText: 'First()', kind: 'linq', detail: '첫 번째 원소' },
  { label: 'FirstOrDefault', insertText: 'FirstOrDefault()', kind: 'linq', detail: '첫 원소 (없으면 기본값)' },
  // Math / Array / Console / Parse
  { label: 'Sort', insertText: 'Sort()', kind: 'method', detail: 'Array.Sort / List.Sort 정렬' },
  { label: 'Abs', insertText: 'Abs()', kind: 'method', detail: 'Math.Abs 절댓값' },
  { label: 'Sqrt', insertText: 'Sqrt()', kind: 'method', detail: 'Math.Sqrt 제곱근' },
  { label: 'Pow', insertText: 'Pow()', kind: 'method', detail: 'Math.Pow 거듭제곱' },
  { label: 'Ceiling', insertText: 'Ceiling()', kind: 'method', detail: 'Math.Ceiling 올림' },
  { label: 'Floor', insertText: 'Floor()', kind: 'method', detail: 'Math.Floor 내림' },
  { label: 'WriteLine', insertText: 'WriteLine()', kind: 'method', detail: 'Console.WriteLine 디버그 출력' },
  { label: 'Parse', insertText: 'Parse()', kind: 'method', detail: '문자열을 숫자로 변환' },
  { label: 'TryParse', insertText: 'TryParse(, out int n)', kind: 'method', detail: '안전하게 숫자로 변환' },
  { label: 'MaxValue', insertText: 'MaxValue', kind: 'method', detail: '타입 최댓값 (int.MaxValue 등)' },
  { label: 'MinValue', insertText: 'MinValue', kind: 'method', detail: '타입 최솟값 (int.MinValue 등)' },
  { label: 'GetLength', insertText: 'GetLength(0)', kind: 'method', detail: '2차원 배열 행(0)/열(1) 길이' },
];

function extractCodeIdentifiers(code: string, excludePrefix: string): CompletionItem[] {
  const matches = code.match(/\b[A-Za-z_][A-Za-z0-9_]{2,}\b/g) || [];
  const seen = new Set<string>();
  const items: CompletionItem[] = [];
  for (const w of matches) {
    if (w === excludePrefix || seen.has(w)) continue;
    seen.add(w);
    items.push({ label: w, insertText: w, kind: 'var', detail: '현재 코드의 식별자' });
  }
  return items;
}

export function getCSharpCompletions(
  code: string,
  cursorPos: number,
  forceOpen = false
): { prefix: string; replaceStart: number; items: CompletionItem[] } | null {
  const before = code.slice(0, cursorPos);
  const memberMatch = before.match(/\.([A-Za-z_][A-Za-z0-9_]*)?$/);

  if (memberMatch) {
    const prefix = memberMatch[1] || '';
    const replaceStart = cursorPos - prefix.length;
    const lower = prefix.toLowerCase();
    const filtered = MEMBER_ITEMS.filter((item) =>
      lower ? item.label.toLowerCase().startsWith(lower) : true
    ).slice(0, 10);
    if (filtered.length === 0) return null;
    return { prefix, replaceStart, items: filtered };
  }

  const wordMatch = before.match(/([A-Za-z_][A-Za-z0-9_]*)$/);
  const prefix = wordMatch ? wordMatch[1] : '';
  if (!forceOpen && prefix.length < 2) return null;

  const replaceStart = cursorPos - prefix.length;
  const lower = prefix.toLowerCase();

  const localVars = extractCodeIdentifiers(code, prefix);
  const pool = [...GENERAL_ITEMS, ...localVars];
  const seen = new Set<string>();
  const filtered: CompletionItem[] = [];

  for (const item of pool) {
    if (seen.has(item.label)) continue;
    if (!lower || item.label.toLowerCase().startsWith(lower)) {
      seen.add(item.label);
      filtered.push(item);
      if (filtered.length >= 10) break;
    }
  }

  if (filtered.length === 0) return null;
  return { prefix, replaceStart, items: filtered };
}
