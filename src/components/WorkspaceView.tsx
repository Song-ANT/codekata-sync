import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  CloudUpload,
  Copy,
  Download,
  FileCode2,
  FolderOpen,
  Github,
  Globe,
  ListChecks,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Terminal,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import type {
  AppSettings,
  CurriculumProblem,
  MyPathItem,
  ParsedProblem,
  ProblemNote,
  RunTestsResponse,
  TestCase,
} from '../../shared/types';
import {
  buildInjectAndSubmitScript,
  PARSE_PROGRAMMERS_SCRIPT,
  SWITCH_TO_CSHARP_SCRIPT,
} from '../programmers-scripts';
import { getCSharpCompletions, type CompletionItem } from '../utils/csharpCompletions';
import { highlightCSharp } from '../utils/csharpHighlighter';
import {
  handleAutoCloseChar,
  handleDeleteLine,
  handleDuplicateLine,
  handleMoveLine,
  handlePairBackspace,
  handleSmartEnter,
  handleTabIndent,
  handleToggleLineComment,
  type EditorEditResult,
} from '../utils/editorShortcuts';
import type { ElectronWebviewElement } from '../vite-env';

type ActiveTarget = CurriculumProblem | MyPathItem;

function ensureCSharpUrl(url: string): string {
  try {
    const u = new URL(url);
    if (u.hostname.includes('programmers.co.kr') && u.pathname.includes('/lessons/')) {
      u.searchParams.set('language', 'csharp');
      return u.toString();
    }
    return url;
  } catch {
    return url;
  }
}

interface Props {
  activeTarget: ActiveTarget;
  settings: AppSettings;
  webviewPreloadPath: string;
  inMyPath: boolean;
  onToggleMyPath: () => void;
  onNotify: (msg: string, type?: 'info' | 'success' | 'error') => void;
  onMarkSolved: (problem: ParsedProblem, pushed: boolean, githubUrl?: string) => void;
}

export const WorkspaceView: React.FC<Props> = ({
  activeTarget,
  settings,
  webviewPreloadPath,
  inMyPath,
  onToggleMyPath,
  onNotify,
  onMarkSolved,
}) => {
  const webviewRef = useRef<ElectronWebviewElement | null>(null);
  const gutterRef = useRef<HTMLDivElement | null>(null);
  const highlightRef = useRef<HTMLPreElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const undoStackRef = useRef<{ value: string; start: number; end: number }[]>([]);
  const redoStackRef = useRef<{ value: string; start: number; end: number }[]>([]);
  const csharpUrl = useMemo(() => ensureCSharpUrl(activeTarget.url), [activeTarget.url]);

  const [leftTab, setLeftTab] = useState<'concept' | 'problem' | 'webview' | 'note'>('problem');
  const [darkDrawer, setDarkDrawer] = useState<'none' | 'cases' | 'results'>('none');

  const [parsed, setParsed] = useState<ParsedProblem | null>(null);
  const [problemDir, setProblemDir] = useState<string>('');
  const [solutionPath, setSolutionPath] = useState<string>('');
  const [code, setCode] = useState<string>('');
  const [starterCodeSnapshot, setStarterCodeSnapshot] = useState<string>('');
  const [testCases, setTestCases] = useState<TestCase[]>([]);
  const [runResponse, setRunResponse] = useState<RunTestsResponse | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isPushing, setIsPushing] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [autocompleteEnabled, setAutocompleteEnabled] = useState(true);
  const [completions, setCompletions] = useState<{
    items: CompletionItem[];
    replaceStart: number;
    activeIdx: number;
    top: number;
    left: number;
  } | null>(null);

  const [note, setNote] = useState<ProblemNote>({
    summary: '',
    approach: '',
    timeComplexity: '',
  });

  const latestRef = useRef({ parsed, problemDir, solutionPath, code, testCases, note, settings });
  latestRef.current = { parsed, problemDir, solutionPath, code, testCases, note, settings };

  const lineNumbers = useMemo(() => {
    const count = Math.max(20, code.split('\n').length);
    return Array.from({ length: count }, (_, i) => i + 1);
  }, [code]);

  const highlightedHtml = useMemo(() => highlightCSharp(code), [code]);

  const difficulty = 'difficulty' in activeTarget ? activeTarget.difficulty : 'Medium';
  const xp = 'xp' in activeTarget ? activeTarget.xp : 20;
  const estMinutes = 'estMinutes' in activeTarget ? activeTarget.estMinutes : 10;

  const runLocalTests = useCallback(
    async (dirOverride?: string, casesOverride?: TestCase[]) => {
      const cur = latestRef.current;
      const targetDir = dirOverride ?? cur.problemDir;
      const targetCases = casesOverride ?? cur.testCases;
      if (!targetDir) {
        onNotify('먼저 [웹뷰] 또는 [불러오기]로 워크스페이스를 준비해 주세요.', 'error');
        return;
      }
      // 실행 직전 최신 코드 강제 저장
      if (cur.solutionPath) {
        if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
        await window.codekata.saveCode(cur.solutionPath, cur.code);
      }
      setIsRunning(true);
      setDarkDrawer('results');
      const res = await window.codekata.runCSharpTests(targetDir, targetCases);
      setRunResponse(res);
      setIsRunning(false);
      if (res.success) {
        const passed = res.results.filter((r) => r.passed).length;
        onNotify(
          `로컬 C# 테스트 완료: ${passed}/${res.results.length} 통과`,
          passed === res.results.length ? 'success' : 'info'
        );
      } else if (res.dotnetMissing) {
        onNotify('.NET SDK가 설치되어 있지 않습니다. 상단 배너에서 자동 설치를 눌러주세요.', 'error');
      } else {
        onNotify('컴파일 또는 실행 오류가 발생했습니다. 결과 패널을 확인해 주세요.', 'error');
      }
    },
    [onNotify]
  );

  const handlePushGithub = useCallback(async () => {
    const cur = latestRef.current;
    if (!cur.parsed) {
      onNotify('먼저 문제를 불러온 뒤 GitHub에 푸쉬할 수 있습니다.', 'error');
      return;
    }
    setIsPushing(true);
    await window.codekata.saveProblemNote(cur.parsed.id, cur.note);
    const res = await window.codekata.pushGithub({
      problem: cur.parsed,
      code: cur.code,
      note: cur.note,
    });
    setIsPushing(false);
    if (res.success) {
      onNotify(res.message, 'success');
      onMarkSolved(cur.parsed, true, res.fileUrl || res.commitUrl);
    } else {
      onNotify(res.message, 'error');
    }
  }, [onMarkSolved, onNotify]);

  const parseFromWebview = useCallback(async () => {
    const wv = webviewRef.current;
    if (!wv) return;
    setIsParsing(true);
    try {
      const raw = await wv.executeJavaScript<{
        ok: boolean;
        id: string;
        title: string;
        category: string;
        url: string;
        descriptionHtml: string;
        constraints: string[];
        paramNames: string[];
        sampleCases: TestCase[];
        starterCode: string;
      }>(PARSE_PROGRAMMERS_SCRIPT);

      if (!raw || !raw.ok || !raw.descriptionHtml) {
        setIsParsing(false);
        return;
      }

      const nextProblem: ParsedProblem = {
        id: raw.id || activeTarget.id,
        platform: 'programmers',
        title: raw.title || activeTarget.title,
        level: activeTarget.level || 'Unrated',
        category: raw.category || activeTarget.category,
        url: raw.url || activeTarget.url,
        descriptionHtml: raw.descriptionHtml,
        constraints: raw.constraints || [],
        paramNames: raw.paramNames || [],
        sampleCases: raw.sampleCases || [],
        starterCode: raw.starterCode || '',
      };

      const prepared = await window.codekata.prepareWorkspace(nextProblem);
      const savedNote = await window.codekata.getProblemNote(nextProblem.id);

      setParsed(nextProblem);
      setProblemDir(prepared.problemDir);
      setSolutionPath(prepared.solutionPath);
      setCode(prepared.code);
      setStarterCodeSnapshot(nextProblem.starterCode || prepared.code);
      setTestCases(prepared.testCases);
      setNote(savedNote);
      setRunResponse(null);

      await window.codekata.watchFile(prepared.solutionPath);
      onNotify(`"${nextProblem.title}" 문제와 입출력 예제 ${prepared.testCases.length}개를 불러왔습니다.`, 'success');
    } catch (err: unknown) {
      onNotify(`파싱 오류: ${err instanceof Error ? err.message : String(err)}`, 'error');
    } finally {
      setIsParsing(false);
    }
  }, [activeTarget, onNotify]);

  useEffect(() => {
    const wv = webviewRef.current;
    if (!wv) return;

    const handleDomReady = () => {
      setTimeout(() => {
        parseFromWebview();
      }, 950);
    };

    const handleIpcMessage = (evt: Event & { channel?: string }) => {
      if (evt.channel === 'programmers:passed') {
        const cur = latestRef.current;
        onNotify('🎉 프로그래머스 채점 통과! 새싹이 자랐습니다 🌱', 'success');
        if (cur.parsed) {
          onMarkSolved(cur.parsed, false);
          if (cur.settings.autoPushOnPass) {
            handlePushGithub();
          }
        }
      }
    };

    wv.addEventListener('dom-ready', handleDomReady);
    wv.addEventListener('ipc-message', handleIpcMessage);
    return () => {
      wv.removeEventListener('dom-ready', handleDomReady);
      wv.removeEventListener('ipc-message', handleIpcMessage);
    };
  }, [handlePushGithub, onMarkSolved, onNotify, parseFromWebview]);

  useEffect(() => {
    const unsubscribe = window.codekata.onFileChanged(({ code: updatedCode }) => {
      setCode(updatedCode);
      onNotify('VS Code에서 저장된 Solution.cs 변경사항을 반영했습니다.', 'info');
      if (latestRef.current.settings.autoRunOnSave) {
        runLocalTests();
      }
    });
    return unsubscribe;
  }, [onNotify, runLocalTests]);

  const handleCodeChange = (nextCode: string, pushHistory = true) => {
    if (pushHistory && nextCode !== code) {
      const el = textareaRef.current;
      undoStackRef.current.push({
        value: code,
        start: el?.selectionStart ?? code.length,
        end: el?.selectionEnd ?? code.length,
      });
      if (undoStackRef.current.length > 200) undoStackRef.current.shift();
      redoStackRef.current = [];
    }
    setCode(nextCode);
    if (solutionPath) {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      saveTimerRef.current = setTimeout(() => {
        window.codekata.saveCode(solutionPath, nextCode);
      }, 350);
    }
  };

  const applyEditResult = (el: HTMLTextAreaElement, res: EditorEditResult | null) => {
    if (!res) return;
    handleCodeChange(res.value, true);
    requestAnimationFrame(() => {
      el.selectionStart = res.selectionStart;
      el.selectionEnd = res.selectionEnd;
    });
  };

  const updateCompletions = (nextCode: string, cursorPos: number, forceOpen = false) => {
    if (!autocompleteEnabled && !forceOpen) {
      setCompletions(null);
      return;
    }
    const found = getCSharpCompletions(nextCode, cursorPos, forceOpen);
    if (!found) {
      setCompletions(null);
      return;
    }
    const el = textareaRef.current;
    const beforeCursor = nextCode.slice(0, cursorPos);
    const linesBefore = beforeCursor.split('\n');
    const rowIdx = linesBefore.length - 1;
    const colIdx = linesBefore[linesBefore.length - 1].length;
    const scrollTop = el?.scrollTop ?? 0;
    const scrollLeft = el?.scrollLeft ?? 0;
    const top = Math.max(12, Math.min(340, 14 + (rowIdx + 1) * 22.3 - scrollTop));
    const left = Math.max(14, Math.min(320, 16 + colIdx * 8.1 - scrollLeft));

    setCompletions({
      items: found.items,
      replaceStart: found.replaceStart,
      activeIdx: 0,
      top,
      left,
    });
  };

  const applyCompletion = (item: CompletionItem) => {
    const el = textareaRef.current;
    if (!el || !completions) return;
    const cursorPos = el.selectionEnd;
    const before = code.slice(0, completions.replaceStart);
    const after = code.slice(cursorPos);
    const nextCode = before + item.insertText + after;

    // 괄호가 있는 메서드는 커서를 괄호 안쪽으로 배치 (예: Add(|))
    const emptyParenIdx = item.insertText.indexOf('()');
    const emptyAngleIdx = item.insertText.indexOf('<>');
    let nextCursor = completions.replaceStart + item.insertText.length;
    if (emptyParenIdx !== -1) {
      nextCursor = completions.replaceStart + emptyParenIdx + 1;
    } else if (emptyAngleIdx !== -1) {
      nextCursor = completions.replaceStart + emptyAngleIdx + 1;
    }

    setCompletions(null);
    handleCodeChange(nextCode, true);
    requestAnimationFrame(() => {
      el.focus();
      el.selectionStart = el.selectionEnd = nextCursor;
    });
  };

  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const el = e.currentTarget;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const ctrl = e.ctrlKey || e.metaKey;
    const keyLower = e.key.toLowerCase();

    // Ctrl+Space: 수동 자동완성 팝업 열기
    if (ctrl && e.code === 'Space') {
      e.preventDefault();
      updateCompletions(code, end, true);
      return;
    }

    // 자동완성 팝업이 열려 있을 때 키보드 네비게이션
    if (completions && completions.items.length > 0) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setCompletions((prev) =>
          prev ? { ...prev, activeIdx: (prev.activeIdx + 1) % prev.items.length } : null
        );
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setCompletions((prev) =>
          prev
            ? {
                ...prev,
                activeIdx: (prev.activeIdx - 1 + prev.items.length) % prev.items.length,
              }
            : null
        );
        return;
      }
      if (e.key === 'Tab' || e.key === 'Enter') {
        e.preventDefault();
        applyCompletion(completions.items[completions.activeIdx]);
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        setCompletions(null);
        return;
      }
    }

    // Ctrl+Z: Undo
    if (ctrl && !e.shiftKey && keyLower === 'z') {
      if (undoStackRef.current.length > 0) {
        e.preventDefault();
        const prev = undoStackRef.current.pop()!;
        redoStackRef.current.push({ value: code, start, end });
        handleCodeChange(prev.value, false);
        requestAnimationFrame(() => {
          el.selectionStart = prev.start;
          el.selectionEnd = prev.end;
        });
      }
      return;
    }

    // Ctrl+Y or Ctrl+Shift+Z: Redo
    if ((ctrl && keyLower === 'y') || (ctrl && e.shiftKey && keyLower === 'z')) {
      if (redoStackRef.current.length > 0) {
        e.preventDefault();
        const next = redoStackRef.current.pop()!;
        undoStackRef.current.push({ value: code, start, end });
        handleCodeChange(next.value, false);
        requestAnimationFrame(() => {
          el.selectionStart = next.start;
          el.selectionEnd = next.end;
        });
      }
      return;
    }

    // Ctrl+S: 즉시 저장
    if (ctrl && keyLower === 's') {
      e.preventDefault();
      if (solutionPath) {
        if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
        window.codekata.saveCode(solutionPath, code).then(() => {
          onNotify('Solution.cs를 저장했습니다.', 'info');
        });
      }
      return;
    }

    // Ctrl+' : 로컬 C# 테스트 실행
    if (ctrl && (e.key === "'" || e.code === 'Quote')) {
      e.preventDefault();
      runLocalTests();
      return;
    }

    // Ctrl+Enter: 프로그래머스 제출 및 채점
    if (ctrl && e.key === 'Enter') {
      e.preventDefault();
      handleInjectAndSubmit();
      return;
    }

    // Ctrl+/ : 한 줄 / 블록 주석 토글 (//)
    if (ctrl && (e.key === '/' || e.code === 'Slash')) {
      e.preventDefault();
      applyEditResult(el, handleToggleLineComment(code, start, end));
      return;
    }

    // Ctrl+D : 현재 줄(또는 선택 블록) 복제
    if (ctrl && !e.shiftKey && keyLower === 'd') {
      e.preventDefault();
      applyEditResult(el, handleDuplicateLine(code, start, end));
      return;
    }

    // Ctrl+Shift+K : 현재 줄 삭제
    if (ctrl && e.shiftKey && keyLower === 'k') {
      e.preventDefault();
      applyEditResult(el, handleDeleteLine(code, start, end));
      return;
    }

    // Alt+ArrowUp / Alt+ArrowDown : 줄 위/아래 이동
    if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
      e.preventDefault();
      applyEditResult(el, handleMoveLine(code, start, end, e.key === 'ArrowUp' ? 'up' : 'down'));
      return;
    }

    // Tab / Shift+Tab : 4칸 들여쓰기 / 내어쓰기
    if (e.key === 'Tab') {
      e.preventDefault();
      applyEditResult(el, handleTabIndent(code, start, end, e.shiftKey));
      return;
    }

    // Enter : 스마트 들여쓰기
    if (e.key === 'Enter') {
      e.preventDefault();
      applyEditResult(el, handleSmartEnter(code, start, end));
      return;
    }

    // '}' 입력 시 현재 줄이 4칸 이상 공백만 있으면 자동으로 4칸 내어쓰기
    if (e.key === '}' && start === end) {
      const lineStart = code.lastIndexOf('\n', start - 1) + 1;
      const before = code.slice(lineStart, start);
      if (/^ {4,}$/.test(before)) {
        e.preventDefault();
        const value = code.slice(0, start - 4) + '}' + code.slice(end);
        applyEditResult(el, { value, selectionStart: start - 3, selectionEnd: start - 3 });
        return;
      }
    }

    // Backspace: 빈 괄호/따옴표 쌍 동시 삭제
    if (e.key === 'Backspace' && !ctrl && !e.altKey) {
      const res = handlePairBackspace(code, start, end);
      if (res) {
        e.preventDefault();
        applyEditResult(el, res);
        return;
      }
    }

    // 괄호 / 따옴표 자동 닫기 & 닫는 괄호 스킵 ({}, (), [], "", '')
    if (!ctrl && !e.altKey && e.key.length === 1) {
      const res = handleAutoCloseChar(code, start, end, e.key);
      if (res) {
        e.preventDefault();
        applyEditResult(el, res);
      }
    }
  };

  const handleResetCode = async () => {
    if (!starterCodeSnapshot) return;
    setCode(starterCodeSnapshot);
    if (solutionPath) {
      await window.codekata.saveCode(solutionPath, starterCodeSnapshot);
    }
    onNotify('초기 C# 템플릿 코드로 되돌렸습니다.', 'info');
  };

  const handleOpenVsCode = async () => {
    if (!problemDir || !solutionPath) {
      onNotify('먼저 문제가 로드된 뒤 VS Code로 열 수 있습니다.', 'error');
      return;
    }
    const res = await window.codekata.openInVsCode(problemDir, solutionPath);
    onNotify(res.message, res.ok ? 'success' : 'error');
  };

  const handleSwitchCSharp = async () => {
    const wv = webviewRef.current;
    if (!wv) return;
    const res = await wv.executeJavaScript<{ ok: boolean; message: string }>(SWITCH_TO_CSHARP_SCRIPT);
    onNotify(res.message, res.ok ? 'success' : 'info');
    if (res.ok) setTimeout(() => parseFromWebview(), 800);
  };

  const handleInjectAndSubmit = useCallback(async () => {
    const wv = webviewRef.current;
    if (!wv) return;
    const cur = latestRef.current;
    if (cur.solutionPath) {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      await window.codekata.saveCode(cur.solutionPath, cur.code);
    }
    setLeftTab('webview');
    const res = await wv.executeJavaScript<{ ok: boolean; message: string }>(
      buildInjectAndSubmitScript(cur.code, true)
    );
    onNotify(res.message, res.ok ? 'success' : 'error');
  }, [onNotify]);

  // 전역 단축키 (에디터 바깥에 포커스가 있어도 동작)
  useEffect(() => {
    const onGlobalKeyDown = (e: KeyboardEvent) => {
      const ctrl = e.ctrlKey || e.metaKey;
      // 에디터 내부는 handleEditorKeyDown에서 처리하므로 중복 방지
      if (document.activeElement === textareaRef.current) {
        if (e.altKey && (e.key === '1' || e.key === '2')) {
          e.preventDefault();
          setDarkDrawer((d) =>
            e.key === '1' ? (d === 'cases' ? 'none' : 'cases') : d === 'results' ? 'none' : 'results'
          );
        }
        return;
      }

      if (ctrl && (e.key === "'" || e.code === 'Quote')) {
        e.preventDefault();
        runLocalTests();
      } else if (ctrl && e.key === 'Enter') {
        e.preventDefault();
        handleInjectAndSubmit();
      } else if (e.altKey && e.key === '1') {
        e.preventDefault();
        setDarkDrawer((d) => (d === 'cases' ? 'none' : 'cases'));
      } else if (e.altKey && e.key === '2') {
        e.preventDefault();
        setDarkDrawer((d) => (d === 'results' ? 'none' : 'results'));
      } else if (ctrl && e.shiftKey && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        handlePushGithub();
      }
    };
    window.addEventListener('keydown', onGlobalKeyDown);
    return () => window.removeEventListener('keydown', onGlobalKeyDown);
  }, [handleInjectAndSubmit, handlePushGithub, runLocalTests]);

  const updateTestCase = async (id: string, updater: (tc: TestCase) => TestCase) => {
    const next = testCases.map((tc) => (tc.id === id ? updater(tc) : tc));
    setTestCases(next);
    if (problemDir) await window.codekata.saveTestCases(problemDir, next);
  };

  const addCustomTestCase = async () => {
    const paramCount = Math.max(parsed?.paramNames.length || 0, testCases[0]?.inputs.length || 1);
    const newCase: TestCase = {
      id: `custom-${Date.now()}`,
      inputs: Array.from({ length: paramCount }, () => ''),
      expectedOutput: '',
      isCustom: true,
      enabled: true,
    };
    const next = [...testCases, newCase];
    setTestCases(next);
    if (problemDir) await window.codekata.saveTestCases(problemDir, next);
  };

  const deleteTestCase = async (id: string) => {
    const next = testCases.filter((tc) => tc.id !== id);
    setTestCases(next);
    if (problemDir) await window.codekata.saveTestCases(problemDir, next);
  };

  const handleNoteChange = (field: keyof ProblemNote, value: string) => {
    const next = { ...note, [field]: value };
    setNote(next);
    if (parsed) window.codekata.saveProblemNote(parsed.id, next);
  };

  return (
    <div className="workspace-split">
      {/* ==================== 좌측 라이트 패널 (문제 / 웹뷰 / 힌트 / GitHub 요약) ==================== */}
      <section className="light-pane">
        <div className="light-tabs">
          <div className="light-tab-list">
            <button
              className={`light-tab ${leftTab === 'concept' ? 'active' : ''}`}
              onClick={() => setLeftTab('concept')}
            >
              <BookOpen size={14} /> 힌트
            </button>
            <button
              className={`light-tab ${leftTab === 'problem' ? 'active' : ''}`}
              onClick={() => setLeftTab('problem')}
            >
              <FileCode2 size={14} /> 문제
            </button>
            <button
              className={`light-tab ${leftTab === 'webview' ? 'active' : ''}`}
              onClick={() => setLeftTab('webview')}
            >
              <Globe size={14} /> 웹뷰
            </button>
            <button
              className={`light-tab ${leftTab === 'note' ? 'active' : ''}`}
              onClick={() => setLeftTab('note')}
            >
              <Github size={14} /> 요약
            </button>
          </div>

          <button
            className="btn btn-sm"
            onClick={parseFromWebview}
            disabled={isParsing}
            title="프로그래머스 웹뷰에서 문제와 예제를 다시 불러옵니다"
          >
            <Download size={13} /> {isParsing ? '로드 중...' : '불러오기'}
          </button>
        </div>

        <div className="light-body">
          {/* 탭 1: 기본개념 / 힌트 */}
          <div
            className="problem-article"
            style={{ display: leftTab === 'concept' ? 'block' : 'none' }}
          >
            <div className="problem-title-main">
              {activeTarget.title}
              <span className={`diff-badge diff-${difficulty}`}>{difficulty}</span>
            </div>
            <div className="problem-meta-sub">
              <span>{xp}XP</span> · <span>평균 {estMinutes}분</span> · <span>{activeTarget.category}</span>
            </div>

            <div className="ct-section-card" style={{ marginTop: 18 }}>
              <div className="ct-section-title">C# 핵심 접근 힌트</div>
              <p style={{ fontSize: 13.5, color: 'var(--lt-text)' }}>{activeTarget.hint}</p>
            </div>

            <div className="ct-section-card">
              <div className="ct-section-title">빠른 풀이 워크플로우</div>
              <ol style={{ marginLeft: 18, fontSize: 13, color: 'var(--lt-text)', lineHeight: 1.8 }}>
                <li>
                  <b>[프로그래머스 웹뷰]</b> 탭에서 한 번 로그인해 두면 세션이 유지됩니다.
                </li>
                <li>
                  우측 다크 에디터 또는 <b>[VS Code로 열기]</b>에서 C# 코드를 작성합니다.
                </li>
                <li>
                  하단 <b>[코드 실행]</b>으로 로컬 테스트(커스텀 입출력 포함)를 검증합니다.
                </li>
                <li>
                  하단 <b>[제출 및 채점]</b>으로 실제 프로그래머스 채점을 통과하고, <b>[GitHub 푸쉬]</b>로 포트폴리오에 기록합니다.
                </li>
              </ol>
            </div>
          </div>

          {/* 탭 2: 문제 설명 & 제한사항 & 입출력 예제 */}
          <div
            className="problem-article"
            style={{ display: leftTab === 'problem' ? 'block' : 'none' }}
          >
            <div className="problem-header-row">
              <div>
                <div className="problem-title-main">
                  {parsed?.title || activeTarget.title}
                  <span className={`diff-badge diff-${difficulty}`}>{difficulty}</span>
                </div>
                <div className="problem-meta-sub">
                  <span>{xp}XP</span> · <span>평균 {estMinutes}분</span> · <span>{activeTarget.level}</span> ·{' '}
                  <span>{parsed?.category || activeTarget.category}</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                <button
                  className="btn btn-sm"
                  onClick={onToggleMyPath}
                  title={inMyPath ? '내 커리큘럼 길에서 제거' : '내 커리큘럼 길에 담기'}
                >
                  {inMyPath ? <BookmarkCheck size={14} color="var(--green-dark)" /> : <Bookmark size={14} />}
                </button>
                <button
                  className="btn btn-sm btn-purple has-tooltip"
                  data-tooltip="GitHub Public 푸쉬 (Ctrl + Shift + P)"
                  onClick={handlePushGithub}
                  disabled={isPushing}
                >
                  <Github size={13} /> {isPushing ? '푸쉬 중...' : 'GitHub 푸쉬'}
                </button>
              </div>
            </div>

            {parsed ? (
              <div className="problem-html" dangerouslySetInnerHTML={{ __html: parsed.descriptionHtml }} />
            ) : (
              <div className="ct-section-card" style={{ textAlign: 'center', padding: 28 }}>
                <p style={{ marginBottom: 12, color: 'var(--lt-text-sub)' }}>
                  프로그래머스 페이지를 불러오는 중입니다. 로그인이 필요하면 <b>[프로그래머스 웹뷰]</b> 탭에서 로그인해 주세요.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
                  <button className="btn btn-sm" onClick={() => setLeftTab('webview')}>
                    <Globe size={13} /> 웹뷰 열기
                  </button>
                  <button className="btn btn-sm btn-blue" onClick={parseFromWebview}>
                    <RefreshCw size={13} /> 문제 다시 불러오기
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 탭 3: 프로그래머스 내장 웹뷰 (언마운트 방지) */}
          <div
            style={{
              display: leftTab === 'webview' ? 'flex' : 'none',
              flex: 1,
              flexDirection: 'column',
              height: '100%',
            }}
          >
            <div
              style={{
                padding: '6px 12px',
                background: 'var(--lt-card)',
                borderBottom: '1px solid var(--lt-border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: 12,
              }}
            >
              <span style={{ color: 'var(--lt-text-sub)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {csharpUrl}
              </span>
              <button className="btn btn-sm" onClick={handleSwitchCSharp}>
                C# 전환
              </button>
            </div>
            <webview
              ref={webviewRef as unknown as React.RefObject<HTMLElement>}
              src={csharpUrl}
              preload={webviewPreloadPath || undefined}
              partition="persist:programmers"
              allowpopups={true}
              style={{ width: '100%', height: '100%', flex: 1, background: '#fff' }}
            />
          </div>

          {/* 탭 4: GitHub Public 요약 & 회고 */}
          <div
            className="problem-article"
            style={{ display: leftTab === 'note' ? 'block' : 'none' }}
          >
            <div className="ct-section-card" style={{ marginTop: 0 }}>
              <div className="ct-section-title">GitHub Public 포트폴리오용 요약 &amp; 회고</div>
              <p style={{ fontSize: 12.5, color: 'var(--lt-text-sub)', marginBottom: 14 }}>
                저작권 보호를 위해 문제 원문 대신 <b>핵심 요약 + 원본 링크 + 내 풀이(Solution.cs)</b>가 Public 저장소에 깔끔하게 올라갑니다.
              </p>

              <div className="form-group">
                <label className="form-label">문제 핵심 요약 (2~3줄)</label>
                <textarea
                  className="textarea"
                  rows={3}
                  placeholder="예: 주어진 작업 진도와 속도를 바탕으로 각 배포마다 몇 개의 기능이 배포되는지 계산하는 문제"
                  value={note.summary}
                  onChange={(e) => handleNoteChange('summary', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">내 풀이 접근법 &amp; 회고</label>
                <textarea
                  className="textarea"
                  rows={4}
                  placeholder="예: 남은 일수를 올림 계산해 Queue<int>에 넣고, 앞 기능보다 빨리 끝나는 작업들을 묶어서 카운트했다."
                  value={note.approach}
                  onChange={(e) => handleNoteChange('approach', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">시간 복잡도</label>
                <input
                  className="input"
                  placeholder="예: O(N)"
                  value={note.timeComplexity}
                  onChange={(e) => handleNoteChange('timeComplexity', e.target.value)}
                />
              </div>

              <button
                className="btn btn-purple"
                onClick={handlePushGithub}
                disabled={isPushing}
              >
                <Github size={14} /> {isPushing ? 'GitHub에 푸쉬 중...' : '이 요약과 함께 GitHub 푸쉬'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 우측 다크 IDE 패널 (코드트리 에디터 스타일) ==================== */}
      <section className="dark-pane">
        <div className="dark-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="lang-pill">C#</span>
            <button
              className="btn btn-sm btn-dark has-tooltip tooltip-bottom"
              data-tooltip="VS Code에서 Solution.cs 열기"
              onClick={handleOpenVsCode}
            >
              VS Code로 열기
            </button>
            {problemDir && (
              <button
                className="btn btn-sm btn-dark has-tooltip tooltip-bottom"
                data-tooltip="로컬 문제 폴더 열기"
                onClick={() => window.codekata.openFolder(problemDir)}
              >
                <FolderOpen size={13} /> 폴더
              </button>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              className="btn btn-sm btn-dark has-tooltip tooltip-bottom"
              style={{
                borderColor: autocompleteEnabled ? '#4ade80' : '#64748b',
                color: autocompleteEnabled ? '#4ade80' : '#9da5b4',
              }}
              data-tooltip={
                autocompleteEnabled
                  ? '자동완성 켜짐 (클릭 시 실전 코테 모드로 끄기)'
                  : '실전 코테 모드 (자동완성 꺼짐 · Ctrl+Space로 수동 호출)'
              }
              onClick={() => {
                setAutocompleteEnabled((v) => !v);
                setCompletions(null);
              }}
            >
              <Sparkles size={13} /> {autocompleteEnabled ? '자동완성 ON' : '실전모드'}
            </button>
            <button
              className="btn btn-sm btn-dark has-tooltip tooltip-bottom"
              data-tooltip="초기 C# 템플릿으로 되돌리기"
              onClick={handleResetCode}
            >
              <RotateCcw size={13} /> 코드 초기화
            </button>
            <span className="conn-dot">{solutionPath ? '연결됨' : '대기 중'}</span>
          </div>
        </div>

        {/* 줄번호 + 구문강조 C# 에디터 */}
        <div className="editor-body">
          <div ref={gutterRef} className="line-gutter">
            {lineNumbers.map((n) => (
              <div key={n}>{n}</div>
            ))}
          </div>
          <div className="code-stage">
            <pre
              ref={highlightRef}
              className="code-highlight-layer"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: highlightedHtml }}
            />
            <textarea
              ref={textareaRef}
              className="code-textarea"
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              value={code}
              onScroll={() => {
                if (!textareaRef.current) return;
                const { scrollTop, scrollLeft } = textareaRef.current;
                if (gutterRef.current) gutterRef.current.scrollTop = scrollTop;
                if (highlightRef.current) {
                  highlightRef.current.scrollTop = scrollTop;
                  highlightRef.current.scrollLeft = scrollLeft;
                }
              }}
              onKeyDown={handleEditorKeyDown}
              onBlur={() => setTimeout(() => setCompletions(null), 150)}
              onChange={(e) => {
                const val = e.target.value;
                const pos = e.target.selectionEnd;
                handleCodeChange(val);
                updateCompletions(val, pos, false);
              }}
              placeholder="// 문제가 로드되면 C# 기본 코드가 여기에 표시됩니다. VS Code로 열어 편집해도 실시간으로 동기화됩니다."
            />
            {completions && completions.items.length > 0 && (
              <div
                className="ac-popup"
                style={{ top: completions.top, left: completions.left }}
              >
                {completions.items.map((item, idx) => (
                  <button
                    key={`${item.kind}-${item.label}`}
                    type="button"
                    className={`ac-item ${idx === completions.activeIdx ? 'active' : ''}`}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      applyCompletion(item);
                    }}
                  >
                    <span className={`ac-kind ac-kind-${item.kind}`}>
                      {item.kind === 'method'
                        ? 'M'
                        : item.kind === 'linq'
                          ? 'L'
                          : item.kind === 'type'
                            ? 'T'
                            : item.kind === 'keyword'
                              ? 'K'
                              : item.kind === 'snippet'
                                ? 'S'
                                : 'V'}
                    </span>
                    <span className="ac-label">{item.label}</span>
                    <span className="ac-detail">{item.detail}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 하단 접이식 테스트케이스 / 결과 콘솔 */}
        {darkDrawer !== 'none' && (
          <div className="dark-drawer">
            <div className="dark-drawer-header">
              <span>
                {darkDrawer === 'cases'
                  ? `테스트케이스 (${testCases.length}개 · 커스텀 추가 가능)`
                  : 'C# 로컬 실행 결과'}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {darkDrawer === 'cases' && (
                  <button className="btn btn-sm btn-dark" onClick={addCustomTestCase}>
                    <Plus size={12} /> 커스텀 케이스 추가
                  </button>
                )}
                <button
                  className="btn btn-sm btn-dark"
                  style={{ padding: '3px 6px' }}
                  onClick={() => setDarkDrawer('none')}
                >
                  <X size={13} />
                </button>
              </div>
            </div>

            <div className="dark-drawer-body">
              {darkDrawer === 'cases' ? (
                testCases.length === 0 ? (
                  <div style={{ color: 'var(--dk-sub)', fontSize: 12.5 }}>
                    예제가 없습니다. [+ 커스텀 케이스 추가]를 눌러 입력/출력 예제를 직접 추가해 보세요.
                  </div>
                ) : (
                  testCases.map((tc, idx) => (
                    <div key={tc.id} className="dk-tc-card">
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: 8,
                          fontSize: 12,
                          fontWeight: 600,
                        }}
                      >
                        <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                          <input
                            type="checkbox"
                            checked={tc.enabled}
                            onChange={(e) =>
                              updateTestCase(tc.id, (prev) => ({ ...prev, enabled: e.target.checked }))
                            }
                          />
                          <span>
                            Case #{idx + 1} {tc.isCustom ? '(커스텀)' : '(기본 예제)'}
                          </span>
                        </label>
                        <button
                          className="btn btn-sm btn-dark"
                          style={{ padding: '2px 6px', color: '#f87171' }}
                          onClick={() => deleteTestCase(tc.id)}
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>

                      {tc.inputs.map((inp, pIdx) => (
                        <div
                          key={pIdx}
                          style={{ display: 'grid', gridTemplateColumns: '95px 1fr', gap: 8, alignItems: 'center', marginBottom: 6 }}
                        >
                          <span style={{ fontSize: 11.5, color: 'var(--dk-sub)', fontFamily: 'Consolas, monospace' }}>
                            {parsed?.paramNames[pIdx] || `arg${pIdx + 1}`}
                          </span>
                          <input
                            className="dk-input"
                            value={inp}
                            onChange={(e) =>
                              updateTestCase(tc.id, (prev) => {
                                const nextInputs = [...prev.inputs];
                                nextInputs[pIdx] = e.target.value;
                                return { ...prev, inputs: nextInputs };
                              })
                            }
                          />
                        </div>
                      ))}

                      <div style={{ display: 'grid', gridTemplateColumns: '95px 1fr', gap: 8, alignItems: 'center' }}>
                        <span style={{ fontSize: 11.5, color: '#4ade80', fontFamily: 'Consolas, monospace' }}>
                          expected
                        </span>
                        <input
                          className="dk-input"
                          value={tc.expectedOutput}
                          onChange={(e) =>
                            updateTestCase(tc.id, (prev) => ({ ...prev, expectedOutput: e.target.value }))
                          }
                        />
                      </div>
                    </div>
                  ))
                )
              ) : !runResponse ? (
                <div style={{ color: 'var(--dk-sub)', fontSize: 12.5 }}>
                  하단 <b>[코드 실행 ▶]</b>을 누르면 로컬 `.NET 8 SDK`로 C# 코드를 컴파일해 검증합니다.
                </div>
              ) : runResponse.compileError ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, height: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: '#fca5a5' }}>
                      컴파일 / 실행 오류 (이 영역 클릭 후 Ctrl+A로 오류만 선택 가능)
                    </span>
                    <button
                      className="btn btn-sm btn-dark"
                      onClick={() => {
                        navigator.clipboard.writeText(runResponse.compileError || '');
                        onNotify('오류 메시지를 클립보드에 복사했습니다.', 'success');
                      }}
                    >
                      <Copy size={12} /> 오류 복사
                    </button>
                  </div>
                  <textarea
                    className="error-pre error-textarea"
                    readOnly
                    value={runResponse.compileError}
                    onKeyDown={(e) => {
                      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'a') {
                        e.stopPropagation();
                      }
                    }}
                  />
                </div>
              ) : (
                runResponse.results.map((r, i) => (
                  <div key={r.testCaseId} className={`dk-result-card ${r.passed ? 'pass' : 'fail'}`}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
                        {r.passed ? (
                          <CheckCircle2 size={15} color="#4ade80" />
                        ) : (
                          <XCircle size={15} color="#f87171" />
                        )}
                        Case #{i + 1} — {r.passed ? '통과' : '실패'}
                      </span>
                      <span style={{ fontSize: 11.5, color: 'var(--dk-sub)' }}>{r.durationMs} ms</span>
                    </div>
                    <div className="diff-grid">
                      <div className="diff-box">
                        <div style={{ fontSize: 10.5, color: 'var(--dk-sub)' }}>기대 출력</div>
                        <div>{r.expectedOutput}</div>
                      </div>
                      <div className="diff-box">
                        <div style={{ fontSize: 10.5, color: 'var(--dk-sub)' }}>실제 출력</div>
                        <div style={{ color: r.passed ? '#4ade80' : '#f87171' }}>{r.actualOutput}</div>
                      </div>
                    </div>
                    {r.error && (
                      <div style={{ marginTop: 6, fontSize: 12, color: '#f87171' }}>오류: {r.error}</div>
                    )}
                    {r.stdout && (
                      <pre style={{ marginTop: 6, fontSize: 11.5, color: 'var(--dk-sub)' }}>
                        Console.WriteLine: {r.stdout}
                      </pre>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* 하단 4버튼 고정 액션바 (코드트리 스타일 + 호버 단축키 툴팁) */}
        <div className="dark-actionbar">
          <button
            className={`dark-action-btn has-tooltip ${darkDrawer === 'cases' ? 'active' : ''}`}
            data-tooltip="테스트케이스 열기/닫기 (Alt + 1)"
            onClick={() => setDarkDrawer((d) => (d === 'cases' ? 'none' : 'cases'))}
          >
            테스트케이스 <ListChecks size={15} />
          </button>
          <button
            className={`dark-action-btn has-tooltip ${darkDrawer === 'results' ? 'active' : ''}`}
            data-tooltip="실행 결과 열기/닫기 (Alt + 2)"
            onClick={() => setDarkDrawer((d) => (d === 'results' ? 'none' : 'results'))}
          >
            결과 <Terminal size={15} />
          </button>
          <button
            className="dark-action-btn run-accent has-tooltip"
            data-tooltip="로컬 C# 코드 실행 (Ctrl + ')"
            onClick={() => runLocalTests()}
            disabled={isRunning}
          >
            {isRunning ? '실행 중...' : '코드 실행'} <Play size={14} />
          </button>
          <button
            className="dark-action-btn submit-accent has-tooltip"
            data-tooltip="프로그래머스 제출 및 채점 (Ctrl + Enter)"
            onClick={handleInjectAndSubmit}
          >
            제출 및 채점 <CloudUpload size={15} />
          </button>
        </div>
      </section>
    </div>
  );
};
