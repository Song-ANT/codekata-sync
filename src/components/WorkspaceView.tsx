import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Code2,
  Download,
  FileCode2,
  FolderOpen,
  Github,
  Globe,
  Play,
  Plus,
  RefreshCw,
  Send,
  Trash2,
  XCircle,
} from 'lucide-react';
import type {
  AppSettings,
  CurriculumProblem,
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
import type { ElectronWebviewElement } from '../vite-env';

interface Props {
  activeTarget: CurriculumProblem | { url: string; id: string; title: string; level: string; category: string };
  settings: AppSettings;
  webviewPreloadPath: string;
  onNotify: (msg: string, type?: 'info' | 'success' | 'error') => void;
  onMarkSolved: (problem: ParsedProblem, pushed: boolean, githubUrl?: string) => void;
}

export const WorkspaceView: React.FC<Props> = ({
  activeTarget,
  settings,
  webviewPreloadPath,
  onNotify,
  onMarkSolved,
}) => {
  const webviewRef = useRef<ElectronWebviewElement | null>(null);
  const [leftTab, setLeftTab] = useState<'problem' | 'webview'>('webview');
  const [bottomTab, setBottomTab] = useState<'cases' | 'results' | 'note'>('cases');

  const [parsed, setParsed] = useState<ParsedProblem | null>(null);
  const [problemDir, setProblemDir] = useState<string>('');
  const [solutionPath, setSolutionPath] = useState<string>('');
  const [code, setCode] = useState<string>('');
  const [testCases, setTestCases] = useState<TestCase[]>([]);
  const [runResponse, setRunResponse] = useState<RunTestsResponse | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isPushing, setIsPushing] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [webviewLang, setWebviewLang] = useState<string>('');

  const [note, setNote] = useState<ProblemNote>({
    summary: '',
    approach: '',
    timeComplexity: '',
  });

  // 최신 state 참조용 ref (파일 감시 / 웹뷰 통과 이벤트에서 사용)
  const latestRef = useRef({ parsed, problemDir, solutionPath, code, testCases, note, settings });
  latestRef.current = { parsed, problemDir, solutionPath, code, testCases, note, settings };

  const runLocalTests = useCallback(
    async (dirOverride?: string, casesOverride?: TestCase[]) => {
      const targetDir = dirOverride ?? latestRef.current.problemDir;
      const targetCases = casesOverride ?? latestRef.current.testCases;
      if (!targetDir) {
        onNotify('먼저 웹뷰에서 [문제 불러오기]를 눌러 워크스페이스를 준비해 주세요.', 'error');
        return;
      }
      setIsRunning(true);
      setBottomTab('results');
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
        onNotify('.NET SDK가 설치되어 있지 않습니다. 설정에서 다운로드 링크를 확인하세요.', 'error');
      } else {
        onNotify('컴파일 또는 실행 오류가 발생했습니다. 결과 탭을 확인해 주세요.', 'error');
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

  // 웹뷰에서 문제 파싱
  const parseFromWebview = useCallback(async () => {
    const wv = webviewRef.current;
    if (!wv) return;
    setIsParsing(true);
    try {
      const raw = await wv.executeJavaScript<{
        ok: boolean;
        error?: string;
        id: string;
        title: string;
        category: string;
        url: string;
        descriptionHtml: string;
        constraints: string[];
        paramNames: string[];
        sampleCases: TestCase[];
        starterCode: string;
        currentLang: string;
      }>(PARSE_PROGRAMMERS_SCRIPT);

      if (!raw || !raw.ok || !raw.descriptionHtml) {
        onNotify('프로그래머스 문제 화면이 완전히 로드된 뒤 다시 눌러주세요. (로그인이 필요할 수 있습니다)', 'info');
        setIsParsing(false);
        return;
      }

      setWebviewLang(raw.currentLang || '');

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

  // 웹뷰 이벤트 바인딩 (로드 완료 시 자동 파싱, 채점 통과 감지)
  useEffect(() => {
    const wv = webviewRef.current;
    if (!wv) return;

    const handleDomReady = () => {
      setTimeout(() => {
        parseFromWebview();
      }, 900);
    };

    const handleIpcMessage = (evt: Event & { channel?: string }) => {
      if (evt.channel === 'programmers:passed') {
        const cur = latestRef.current;
        onNotify('🎉 프로그래머스 채점 통과를 감지했습니다!', 'success');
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

  // VS Code 파일 변경 실시간 감지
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

  const handleCodeChange = async (nextCode: string) => {
    setCode(nextCode);
    if (solutionPath) {
      await window.codekata.saveCode(solutionPath, nextCode);
    }
  };

  const handleOpenVsCode = async () => {
    if (!problemDir || !solutionPath) {
      onNotify('먼저 문제를 불러온 뒤 VS Code로 열 수 있습니다.', 'error');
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
    if (res.ok) {
      setTimeout(() => parseFromWebview(), 800);
    }
  };

  const handleInjectToProgrammers = async (autoSubmit: boolean) => {
    const wv = webviewRef.current;
    if (!wv) return;
    setLeftTab('webview');
    const res = await wv.executeJavaScript<{ ok: boolean; message: string }>(
      buildInjectAndSubmitScript(code, autoSubmit)
    );
    onNotify(res.message, res.ok ? 'success' : 'error');
  };

  const updateTestCase = async (id: string, updater: (tc: TestCase) => TestCase) => {
    const next = testCases.map((tc) => (tc.id === id ? updater(tc) : tc));
    setTestCases(next);
    if (problemDir) {
      await window.codekata.saveTestCases(problemDir, next);
    }
  };

  const addCustomTestCase = async () => {
    const paramCount = Math.max(
      parsed?.paramNames.length || 0,
      testCases[0]?.inputs.length || 1
    );
    const newCase: TestCase = {
      id: `custom-${Date.now()}`,
      inputs: Array.from({ length: paramCount }, () => ''),
      expectedOutput: '',
      isCustom: true,
      enabled: true,
    };
    const next = [...testCases, newCase];
    setTestCases(next);
    if (problemDir) {
      await window.codekata.saveTestCases(problemDir, next);
    }
  };

  const deleteTestCase = async (id: string) => {
    const next = testCases.filter((tc) => tc.id !== id);
    setTestCases(next);
    if (problemDir) {
      await window.codekata.saveTestCases(problemDir, next);
    }
  };

  const handleNoteChange = (field: keyof ProblemNote, value: string) => {
    const next = { ...note, [field]: value };
    setNote(next);
    if (parsed) {
      window.codekata.saveProblemNote(parsed.id, next);
    }
  };

  return (
    <div className="workspace-layout">
      {/* 좌측: 문제 뷰어 & 프로그래머스 내장 웹뷰 */}
      <div className="pane">
        <div className="pane-toolbar">
          <div className="tab-group">
            <button
              className={`sub-tab ${leftTab === 'problem' ? 'active' : ''}`}
              onClick={() => setLeftTab('problem')}
            >
              <FileCode2 size={14} /> 문제 &amp; 제한사항
            </button>
            <button
              className={`sub-tab ${leftTab === 'webview' ? 'active' : ''}`}
              onClick={() => setLeftTab('webview')}
            >
              <Globe size={14} /> 프로그래머스 웹뷰
            </button>
          </div>

          <div style={{ display: 'flex', gap: 6 }}>
            <button className="btn btn-sm" onClick={handleSwitchCSharp} title="프로그래머스 언어를 C#으로 전환">
              C# 전환
            </button>
            <button className="btn btn-sm btn-blue" onClick={parseFromWebview} disabled={isParsing}>
              <Download size={13} /> {isParsing ? '불러오는 중...' : '문제 불러오기'}
            </button>
          </div>
        </div>

        <div className="pane-body">
          {/* 문제 설명 뷰 */}
          <div
            className="problem-scroll"
            style={{ display: leftTab === 'problem' ? 'block' : 'none' }}
          >
            {parsed ? (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span className="level-badge level-2">{parsed.level}</span>
                  <span className="category-tag">{parsed.category}</span>
                  {webviewLang && (
                    <span className="category-tag">· 웹뷰 언어: {webviewLang}</span>
                  )}
                </div>
                <h2 style={{ marginTop: 0, marginBottom: 14 }}>
                  #{parsed.id} {parsed.title}
                </h2>
                <div dangerouslySetInnerHTML={{ __html: parsed.descriptionHtml }} />
              </>
            ) : (
              <div style={{ color: 'var(--text-secondary)', padding: 24, textAlign: 'center' }}>
                <p style={{ marginBottom: 12 }}>
                  우측 상단의 <b>[프로그래머스 웹뷰]</b> 탭에서 로그인 및 문제가 로드되면 자동으로 불러옵니다.
                </p>
                <button className="btn btn-blue" onClick={parseFromWebview}>
                  <RefreshCw size={14} /> 지금 문제 불러오기
                </button>
              </div>
            )}
          </div>

          {/* 내장 웹뷰 (언마운트 방지: 로그인 세션 유지) */}
          <div
            style={{
              display: leftTab === 'webview' ? 'flex' : 'none',
              flex: 1,
              flexDirection: 'column',
              height: '100%',
            }}
          >
            <webview
              ref={webviewRef as unknown as React.RefObject<HTMLElement>}
              src={activeTarget.url}
              preload={webviewPreloadPath || undefined}
              partition="persist:programmers"
              allowpopups={true}
              style={{ width: '100%', height: '100%', flex: 1, background: '#fff' }}
            />
          </div>
        </div>
      </div>

      {/* 우측: C# 에디터 + 테스트케이스/결과/GitHub 요약 */}
      <div className="pane">
        <div className="pane-toolbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, fontWeight: 600 }}>
            <Code2 size={15} color="var(--accent)" />
            <span>Solution.cs</span>
            {solutionPath && (
              <button
                className="btn btn-sm"
                onClick={() => window.codekata.openFolder(problemDir)}
                title={problemDir}
              >
                <FolderOpen size={13} /> 폴더
              </button>
            )}
          </div>

          <div style={{ display: 'flex', gap: 6 }}>
            <button className="btn btn-sm" onClick={handleOpenVsCode}>
              VS Code로 열기
            </button>
            <button
              className="btn btn-sm btn-primary"
              onClick={() => runLocalTests()}
              disabled={isRunning}
            >
              <Play size={13} /> {isRunning ? '실행 중...' : '로컬 실행'}
            </button>
            <button
              className="btn btn-sm btn-blue"
              onClick={() => handleInjectToProgrammers(true)}
              title="내 C# 코드를 프로그래머스 웹뷰에 주입하고 채점 제출"
            >
              <Send size={13} /> 채점 제출
            </button>
            <button
              className="btn btn-sm btn-purple"
              onClick={handlePushGithub}
              disabled={isPushing}
            >
              <Github size={13} /> {isPushing ? '푸쉬 중...' : 'GitHub 푸쉬'}
            </button>
          </div>
        </div>

        <div className="editor-split">
          <div className="code-editor-wrap">
            <textarea
              className="code-textarea"
              spellCheck={false}
              value={code}
              onChange={(e) => handleCodeChange(e.target.value)}
              placeholder="// 웹뷰에서 문제를 불러오면 C# 기본 코드가 여기에 표시됩니다. VS Code로 열어 편집할 수도 있습니다."
            />
          </div>

          <div className="bottom-panel">
            <div className="pane-toolbar" style={{ height: 38 }}>
              <div className="tab-group">
                <button
                  className={`sub-tab ${bottomTab === 'cases' ? 'active' : ''}`}
                  onClick={() => setBottomTab('cases')}
                >
                  테스트케이스 ({testCases.length})
                </button>
                <button
                  className={`sub-tab ${bottomTab === 'results' ? 'active' : ''}`}
                  onClick={() => setBottomTab('results')}
                >
                  실행 결과
                  {runResponse?.success && (
                    <span style={{ color: 'var(--success)' }}>
                      ({runResponse.results.filter((r) => r.passed).length}/{runResponse.results.length})
                    </span>
                  )}
                </button>
                <button
                  className={`sub-tab ${bottomTab === 'note' ? 'active' : ''}`}
                  onClick={() => setBottomTab('note')}
                >
                  GitHub 요약 · 회고
                </button>
              </div>

              {bottomTab === 'cases' && (
                <button className="btn btn-sm" onClick={addCustomTestCase}>
                  <Plus size={13} /> 커스텀 케이스 추가
                </button>
              )}
            </div>

            <div className="bottom-body">
              {/* 탭 1: 테스트케이스 (기본 + 커스텀) */}
              {bottomTab === 'cases' && (
                <>
                  {testCases.length === 0 ? (
                    <div style={{ color: 'var(--text-secondary)', fontSize: 12.5 }}>
                      파싱된 입출력 예제가 없습니다. [문제 불러오기]를 누르거나 [+ 커스텀 케이스 추가]로 직접 입력해 주세요.
                    </div>
                  ) : (
                    testCases.map((tc, idx) => (
                      <div key={tc.id} className="tc-card">
                        <div className="tc-header">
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
                            className="btn btn-sm"
                            style={{ padding: '2px 6px', color: 'var(--danger)' }}
                            onClick={() => deleteTestCase(tc.id)}
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>

                        {tc.inputs.map((inp, pIdx) => (
                          <div key={pIdx} className="tc-row">
                            <span className="tc-label">
                              {parsed?.paramNames[pIdx] || `arg${pIdx + 1}`}
                            </span>
                            <input
                              className="input"
                              style={{ padding: '4px 8px', fontSize: 12, fontFamily: 'Consolas, monospace' }}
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

                        <div className="tc-row" style={{ marginBottom: 0 }}>
                          <span className="tc-label" style={{ color: 'var(--success)' }}>
                            expected
                          </span>
                          <input
                            className="input"
                            style={{ padding: '4px 8px', fontSize: 12, fontFamily: 'Consolas, monospace' }}
                            value={tc.expectedOutput}
                            onChange={(e) =>
                              updateTestCase(tc.id, (prev) => ({
                                ...prev,
                                expectedOutput: e.target.value,
                              }))
                            }
                          />
                        </div>
                      </div>
                    ))
                  )}
                </>
              )}

              {/* 탭 2: 실행 결과 */}
              {bottomTab === 'results' && (
                <>
                  {!runResponse ? (
                    <div style={{ color: 'var(--text-secondary)', fontSize: 12.5 }}>
                      상단의 <b>[로컬 실행]</b> 버튼을 누르면 C# 코드를 컴파일하여 모든 테스트케이스를 검증합니다.
                    </div>
                  ) : runResponse.compileError ? (
                    <div>
                      <div style={{ fontWeight: 700, color: 'var(--danger)', marginBottom: 8 }}>
                        {runResponse.dotnetMissing ? '.NET SDK 설치 필요' : '컴파일 / 실행 오류'}
                      </div>
                      <pre className="error-pre">{runResponse.compileError}</pre>
                    </div>
                  ) : (
                    runResponse.results.map((r, i) => (
                      <div key={r.testCaseId} className={`result-card ${r.passed ? 'pass' : 'fail'}`}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
                            {r.passed ? (
                              <CheckCircle2 size={15} color="var(--success)" />
                            ) : (
                              <XCircle size={15} color="var(--danger)" />
                            )}
                            Case #{i + 1} — {r.passed ? '통과' : '실패'}
                          </span>
                          <span style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
                            {r.durationMs} ms
                          </span>
                        </div>
                        <div className="diff-grid">
                          <div className="diff-box">
                            <div style={{ fontSize: 10.5, color: 'var(--text-secondary)' }}>기대 출력</div>
                            <div>{r.expectedOutput}</div>
                          </div>
                          <div className="diff-box">
                            <div style={{ fontSize: 10.5, color: 'var(--text-secondary)' }}>실제 출력</div>
                            <div style={{ color: r.passed ? 'var(--success)' : 'var(--danger)' }}>
                              {r.actualOutput}
                            </div>
                          </div>
                        </div>
                        {r.error && (
                          <div style={{ marginTop: 6, fontSize: 12, color: 'var(--danger)' }}>
                            오류: {r.error}
                          </div>
                        )}
                        {r.stdout && (
                          <pre
                            style={{
                              marginTop: 6,
                              background: 'var(--bg-surface)',
                              padding: '5px 8px',
                              borderRadius: 4,
                              fontSize: 11.5,
                              color: 'var(--text-secondary)',
                            }}
                          >
                            Console.WriteLine: {r.stdout}
                          </pre>
                        )}
                      </div>
                    ))
                  )}
                </>
              )}

              {/* 탭 3: GitHub Public 요약 & 회고 */}
              {bottomTab === 'note' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    저작권 보호를 위해 Public 저장소에는 문제 원문 대신 아래 <b>핵심 요약 + 원본 링크 + 내 풀이(Solution.cs)</b>가 업로드됩니다.
                  </div>
                  <div>
                    <label className="form-label">문제 핵심 요약 (2~3줄)</label>
                    <textarea
                      className="textarea"
                      rows={2}
                      placeholder="예: 주어진 기능들의 배포 가능 일수를 계산해, 앞선 기능과 함께 배포되는 개수를 배열로 반환하는 문제"
                      value={note.summary}
                      onChange={(e) => handleNoteChange('summary', e.target.value)}
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 160px', gap: 10 }}>
                    <div>
                      <label className="form-label">풀이 접근법 &amp; 회고</label>
                      <textarea
                        className="textarea"
                        rows={2}
                        placeholder="예: 남은 작업 일수를 올림 계산한 뒤 Queue<int>로 순회하며 묶음 카운트"
                        value={note.approach}
                        onChange={(e) => handleNoteChange('approach', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="form-label">시간 복잡도</label>
                      <input
                        className="input"
                        placeholder="예: O(N)"
                        value={note.timeComplexity}
                        onChange={(e) => handleNoteChange('timeComplexity', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
