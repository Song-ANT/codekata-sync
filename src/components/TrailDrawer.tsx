import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Bookmark,
  BookmarkCheck,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronsUpDown,
  Compass,
  GitBranch,
  Plus,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import { CSHARP_CURRICULUM } from '../../shared/curriculum';
import type { CurriculumProblem, MyPathItem, SolvedRecord } from '../../shared/types';

interface Props {
  open: boolean;
  initialMode?: 'trails' | 'mypath';
  activeProblemId: string;
  solvedRecords: Record<string, SolvedRecord>;
  myPath: MyPathItem[];
  isSyncing: boolean;
  githubConfigured: boolean;
  onClose: () => void;
  onSelectProblem: (problem: CurriculumProblem | MyPathItem) => void;
  onToggleMyPath: (problem: CurriculumProblem) => void;
  onUpdateMyPath: (next: MyPathItem[]) => void;
  onSyncCloud: () => void;
}

export const TrailDrawer: React.FC<Props> = ({
  open,
  initialMode = 'trails',
  activeProblemId,
  solvedRecords,
  myPath,
  isSyncing,
  githubConfigured,
  onClose,
  onSelectProblem,
  onToggleMyPath,
  onUpdateMyPath,
  onSyncCloud,
}) => {
  const [mode, setMode] = useState<'trails' | 'mypath'>(initialMode);
  const [selectedTrailId, setSelectedTrailId] = useState<string>(CSHARP_CURRICULUM[0].id);

  useEffect(() => {
    if (open) setMode(initialMode);
  }, [open, initialMode]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'all' | 'solved' | 'unsolved'>('all');

  const [openChapters, setOpenChapters] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    CSHARP_CURRICULUM.forEach((t) =>
      t.chapters.forEach((ch) => {
        init[ch.id] = true;
      })
    );
    return init;
  });

  const [openLessons, setOpenLessons] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    CSHARP_CURRICULUM.forEach((t) =>
      t.chapters.forEach((ch) =>
        ch.lessons.forEach((l, idx) => {
          init[l.id] = idx === 0;
        })
      )
    );
    return init;
  });

  // 내 커리큘럼 길 직접 추가 입력
  const [customUrl, setCustomUrl] = useState('');
  const [customTitle, setCustomTitle] = useState('');

  const selectedTrail = useMemo(
    () => CSHARP_CURRICULUM.find((t) => t.id === selectedTrailId) || CSHARP_CURRICULUM[0],
    [selectedTrailId]
  );

  const trailStats = useMemo(() => {
    const total = selectedTrail.problems.length;
    const solved = selectedTrail.problems.filter((p) => Boolean(solvedRecords[p.id])).length;
    return { solved, unsolved: total - solved };
  }, [selectedTrail, solvedRecords]);

  if (!open) return null;

  const handleAddCustomToPath = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = customUrl.trim();
    if (!raw) return;
    const idMatch = raw.match(/lessons\/(\d+)/) || raw.match(/^(\d+)$/);
    const id = idMatch ? idMatch[1] : String(Date.now());
    const url = /^\d+$/.test(raw)
      ? `https://school.programmers.co.kr/learn/courses/30/lessons/${raw}`
      : raw;
    if (myPath.some((i) => i.id === id)) return;
    const nextItem: MyPathItem = {
      id,
      title: customTitle.trim() || `프로그래머스 #${id}`,
      level: 'Custom',
      category: '직접 추가',
      url,
      hint: '내 커리큘럼 길에 직접 추가한 문제',
      addedAt: new Date().toISOString(),
    };
    onUpdateMyPath([...myPath, nextItem]);
    setCustomUrl('');
    setCustomTitle('');
  };

  const handleAddTrailToMyPath = (trailId: string) => {
    const trail = CSHARP_CURRICULUM.find((t) => t.id === trailId);
    if (!trail) return;
    const existing = new Set(myPath.map((m) => m.id));
    const additions: MyPathItem[] = trail.problems
      .filter((p) => !existing.has(p.id))
      .map((p) => ({
        id: p.id,
        title: p.title,
        level: p.level,
        category: p.category,
        url: p.url,
        hint: p.hint,
        addedAt: new Date().toISOString(),
      }));
    if (additions.length > 0) {
      onUpdateMyPath([...myPath, ...additions]);
    }
  };

  const movePathItem = (idx: number, delta: -1 | 1) => {
    const target = idx + delta;
    if (target < 0 || target >= myPath.length) return;
    const next = [...myPath];
    const [removed] = next.splice(idx, 1);
    next.splice(target, 0, removed);
    onUpdateMyPath(next);
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="trail-drawer" onClick={(e) => e.stopPropagation()}>
        {/* Top Bar */}
        <div className="drawer-top">
          <div className="drawer-title">
            {mode === 'trails' ? '모든 Trail' : '내 커리큘럼 길'}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="drawer-mode-toggle">
              <button
                className={`drawer-mode-btn ${mode === 'trails' ? 'active' : ''}`}
                onClick={() => setMode('trails')}
                title="전체 C# Trail 커리큘럼"
              >
                <GitBranch size={14} /> Trail
              </button>
              <button
                className={`drawer-mode-btn ${mode === 'mypath' ? 'active' : ''}`}
                onClick={() => setMode('mypath')}
                title="내가 구성한 커리큘럼 길 (클라우드 동기화)"
              >
                <Compass size={14} /> 내 길 ({myPath.length})
              </button>
            </div>
            <button className="btn btn-icon" style={{ border: 'none' }} onClick={onClose}>
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Subbar */}
        {mode === 'trails' ? (
          <div className="drawer-subbar">
            <button
              className="trail-select-btn"
              onClick={() => setDropdownOpen((v) => !v)}
            >
              <ChevronsUpDown size={14} />
              <span>{selectedTrail.title}</span>
            </button>

            {dropdownOpen && (
              <div className="trail-dropdown-menu">
                {CSHARP_CURRICULUM.map((t) => (
                  <button
                    key={t.id}
                    className="trail-dropdown-item"
                    onClick={() => {
                      setSelectedTrailId(t.id);
                      setDropdownOpen(false);
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--lt-text)' }}>
                        {t.title}
                      </div>
                      <div style={{ fontSize: 11.5, color: 'var(--lt-text-sub)', marginTop: 2 }}>
                        {t.subtitle}
                      </div>
                    </div>
                    {t.id === selectedTrailId && <Check size={16} color="var(--green-dark)" />}
                  </button>
                ))}
              </div>
            )}

            <div className="trail-filter-pills">
              <span>Trail 필터</span>
              <button
                className={`filter-pill ${statusFilter === 'solved' ? 'active' : ''}`}
                onClick={() => setStatusFilter((f) => (f === 'solved' ? 'all' : 'solved'))}
                title="완료한 문제만 보기"
              >
                🌱 {trailStats.solved}
              </button>
              <button
                className={`filter-pill ${statusFilter === 'unsolved' ? 'active' : ''}`}
                onClick={() => setStatusFilter((f) => (f === 'unsolved' ? 'all' : 'unsolved'))}
                title="미완료 문제만 보기"
              >
                🌰 {trailStats.unsolved}
              </button>
            </div>
          </div>
        ) : (
          <div className="drawer-subbar">
            <span style={{ fontSize: 12.5, color: 'var(--lt-text-sub)' }}>
              어느 PC에서 풀든 GitHub(`.codekata/progress.json`)에 자동 저장됩니다.
            </span>
            {githubConfigured && (
              <button className="btn btn-sm btn-blue" onClick={onSyncCloud} disabled={isSyncing}>
                <RefreshCw size={12} /> {isSyncing ? '동기화 중...' : '동기화'}
              </button>
            )}
          </div>
        )}

        {/* Drawer Body */}
        <div className="drawer-scroll">
          {mode === 'trails' ? (
            selectedTrail.chapters.map((chapter) => {
              const isChapterOpen = openChapters[chapter.id] !== false;
              return (
                <div key={chapter.id} className="chapter-box">
                  <button
                    className="chapter-header"
                    onClick={() =>
                      setOpenChapters((prev) => ({ ...prev, [chapter.id]: !isChapterOpen }))
                    }
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      {isChapterOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                      {chapter.title}
                    </span>
                  </button>

                  {isChapterOpen && (
                    <div className="chapter-body">
                      {chapter.lessons.map((lesson) => {
                        const isLessonOpen = Boolean(openLessons[lesson.id]);
                        const solvedInLesson = lesson.problems.filter((p) =>
                          Boolean(solvedRecords[p.id])
                        ).length;
                        const pct = Math.round((solvedInLesson / lesson.problems.length) * 100);

                        const visibleProblems = lesson.problems.filter((p) => {
                          const isSolved = Boolean(solvedRecords[p.id]);
                          if (statusFilter === 'solved') return isSolved;
                          if (statusFilter === 'unsolved') return !isSolved;
                          return true;
                        });

                        return (
                          <div key={lesson.id} className="lesson-card">
                            <button
                              className="lesson-header"
                              onClick={() =>
                                setOpenLessons((prev) => ({
                                  ...prev,
                                  [lesson.id]: !isLessonOpen,
                                }))
                              }
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                {isLessonOpen ? (
                                  <ChevronDown size={15} color="var(--lt-text-sub)" />
                                ) : (
                                  <ChevronRight size={15} color="var(--lt-text-sub)" />
                                )}
                                <div>
                                  <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--lt-text)' }}>
                                    {lesson.title}
                                  </div>
                                  <div style={{ fontSize: 11, color: 'var(--lt-text-muted)' }}>
                                    {lesson.subtitle}
                                  </div>
                                </div>
                              </div>

                              <div className="lesson-progress">
                                <div className="lesson-bar">
                                  <div className="lesson-bar-fill" style={{ width: `${pct}%` }} />
                                </div>
                                <span style={{ fontSize: 11.5, color: 'var(--lt-text-sub)', minWidth: 34, textAlign: 'right' }}>
                                  {pct}%
                                </span>
                              </div>
                            </button>

                            {isLessonOpen && visibleProblems.length > 0 && (
                              <table className="lesson-table">
                                <thead>
                                  <tr>
                                    <th style={{ width: 76 }}>단계</th>
                                    <th>문제</th>
                                    <th style={{ width: 42 }}>시간</th>
                                    <th style={{ width: 38 }}>XP</th>
                                    <th style={{ width: 64 }}>난이도</th>
                                    <th style={{ width: 34 }}></th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {visibleProblems.map((prob, pIdx) => {
                                    const isSolved = Boolean(solvedRecords[prob.id]);
                                    const inMyPath = myPath.some((m) => m.id === prob.id);
                                    const showStage =
                                      pIdx === 0 || visibleProblems[pIdx - 1].stage !== prob.stage;
                                    return (
                                      <tr
                                        key={prob.id}
                                        className={`lesson-row ${activeProblemId === prob.id ? 'current' : ''}`}
                                        onClick={() => {
                                          onSelectProblem(prob);
                                          onClose();
                                        }}
                                      >
                                        <td style={{ color: 'var(--lt-text-sub)', fontSize: 11.5 }}>
                                          {showStage ? prob.stage : ''}
                                        </td>
                                        <td style={{ fontWeight: 600 }}>
                                          <span style={{ marginRight: 6 }}>{isSolved ? '🌱' : '🌰'}</span>
                                          {prob.title}
                                        </td>
                                        <td style={{ color: 'var(--lt-text-sub)' }}>{prob.estMinutes}m</td>
                                        <td style={{ color: 'var(--lt-text-sub)' }}>{prob.xp}</td>
                                        <td>
                                          <span className={`diff-badge diff-${prob.difficulty}`}>
                                            {prob.difficulty}
                                          </span>
                                        </td>
                                        <td>
                                          <button
                                            className="btn btn-icon"
                                            style={{ border: 'none', padding: 3 }}
                                            title={inMyPath ? '내 커리큘럼 길에서 제거' : '내 커리큘럼 길에 담기'}
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              onToggleMyPath(prob);
                                            }}
                                          >
                                            {inMyPath ? (
                                              <BookmarkCheck size={14} color="var(--green-dark)" />
                                            ) : (
                                              <Bookmark size={14} color="var(--lt-text-muted)" />
                                            )}
                                          </button>
                                        </td>
                                      </tr>
                                    );
                                  })}
                                </tbody>
                              </table>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            /* 내 커리큘럼 길 모드 */
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="lesson-card" style={{ padding: 12 }}>
                <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 8 }}>
                  프로그래머스 문제 직접 추가
                </div>
                <form
                  onSubmit={handleAddCustomToPath}
                  style={{ display: 'flex', flexDirection: 'column', gap: 6 }}
                >
                  <input
                    className="input"
                    placeholder="문제 URL 또는 번호 (예: 42586)"
                    value={customUrl}
                    onChange={(e) => setCustomUrl(e.target.value)}
                  />
                  <div style={{ display: 'flex', gap: 6 }}>
                    <input
                      className="input"
                      placeholder="문제 이름 (선택)"
                      value={customTitle}
                      onChange={(e) => setCustomTitle(e.target.value)}
                    />
                    <button type="submit" className="btn btn-blue">
                      <Plus size={14} /> 추가
                    </button>
                  </div>
                </form>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 10 }}>
                  {CSHARP_CURRICULUM.map((t) => (
                    <button
                      key={t.id}
                      className="btn btn-sm"
                      onClick={() => handleAddTrailToMyPath(t.id)}
                    >
                      + {t.title.split('.')[0]}
                    </button>
                  ))}
                </div>
              </div>

              {myPath.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 28, color: 'var(--lt-text-sub)', fontSize: 13 }}>
                  아직 내 커리큘럼 길에 담긴 문제가 없습니다.
                  <br />
                  위에서 트랙을 담거나 Trail 목록의 북마크(🔖)를 눌러 추가해 보세요.
                </div>
              ) : (
                <div className="lesson-card">
                  {myPath.map((item, idx) => {
                    const isSolved = Boolean(solvedRecords[item.id]);
                    return (
                      <div
                        key={item.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '10px 12px',
                          borderBottom: '1px solid #f1f3f5',
                          background: activeProblemId === item.id ? '#eef6ff' : 'transparent',
                          cursor: 'pointer',
                        }}
                        onClick={() => {
                          onSelectProblem(item);
                          onClose();
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span>{isSolved ? '🌱' : '🌰'}</span>
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 13 }}>
                              {idx + 1}. {item.title}
                            </div>
                            <div style={{ fontSize: 11, color: 'var(--lt-text-sub)' }}>
                              #{item.id} · {item.level} · {item.category}
                            </div>
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: 2 }} onClick={(e) => e.stopPropagation()}>
                          <button
                            className="btn btn-icon"
                            style={{ border: 'none', padding: 4 }}
                            disabled={idx === 0}
                            onClick={() => movePathItem(idx, -1)}
                          >
                            <ArrowUp size={13} />
                          </button>
                          <button
                            className="btn btn-icon"
                            style={{ border: 'none', padding: 4 }}
                            disabled={idx === myPath.length - 1}
                            onClick={() => movePathItem(idx, 1)}
                          >
                            <ArrowDown size={13} />
                          </button>
                          <button
                            className="btn btn-icon"
                            style={{ border: 'none', padding: 4, color: 'var(--red)' }}
                            onClick={() => onUpdateMyPath(myPath.filter((m) => m.id !== item.id))}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
