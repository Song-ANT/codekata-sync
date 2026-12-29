import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Cloud,
  Compass,
  Github,
  Play,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { CSHARP_CURRICULUM } from '../../shared/curriculum';
import type { MyPathItem, SolvedRecord } from '../../shared/types';

interface Props {
  myPath: MyPathItem[];
  solvedRecords: Record<string, SolvedRecord>;
  isSyncing: boolean;
  lastSyncedAt: string | null;
  githubConfigured: boolean;
  onSyncCloud: () => void;
  onOpenSettings: () => void;
  onUpdateMyPath: (next: MyPathItem[]) => void;
  onStartProblem: (item: MyPathItem) => void;
}

export const MyPathView: React.FC<Props> = ({
  myPath,
  solvedRecords,
  isSyncing,
  lastSyncedAt,
  githubConfigured,
  onSyncCloud,
  onOpenSettings,
  onUpdateMyPath,
  onStartProblem,
}) => {
  const [customInput, setCustomInput] = useState('');
  const [customTitle, setCustomTitle] = useState('');

  const solvedCount = myPath.filter((item) => Boolean(solvedRecords[item.id])).length;
  const pct = myPath.length > 0 ? Math.round((solvedCount / myPath.length) * 100) : 0;
  const nextProblem = myPath.find((item) => !solvedRecords[item.id]) || null;

  const handleLoadTrack = (trackId: string) => {
    const track = CSHARP_CURRICULUM.find((t) => t.id === trackId);
    if (!track) return;
    const existingIds = new Set(myPath.map((i) => i.id));
    const additions: MyPathItem[] = track.problems
      .filter((p) => !existingIds.has(p.id))
      .map((p) => ({
        id: p.id,
        title: p.title,
        level: p.level,
        category: p.category,
        url: p.url,
        hint: p.hint,
        addedAt: new Date().toISOString(),
      }));
    if (additions.length === 0) return;
    onUpdateMyPath([...myPath, ...additions]);
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = customInput.trim();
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
      category: '내가 추가한 문제',
      url,
      hint: '내 커리큘럼 길에 직접 추가한 문제',
      addedAt: new Date().toISOString(),
    };
    onUpdateMyPath([...myPath, nextItem]);
    setCustomInput('');
    setCustomTitle('');
  };

  const moveItem = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= myPath.length) return;
    const next = [...myPath];
    const [removed] = next.splice(index, 1);
    next.splice(target, 0, removed);
    onUpdateMyPath(next);
  };

  const removeItem = (id: string) => {
    onUpdateMyPath(myPath.filter((i) => i.id !== id));
  };

  return (
    <div className="curriculum-page">
      <div className="hero-card">
        <div style={{ flex: 1, minWidth: 320 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <Compass size={22} color="var(--accent)" />
            <span className="hero-title" style={{ marginBottom: 0 }}>
              내 커리큘럼 길 (My Learning Path)
            </span>
          </div>
          <div className="hero-sub">
            내가 진행 중인 나만의 C# 코드카타 길입니다. GitHub를 연동하면 <b>`.codekata/progress.json`</b>으로 자동 저장되어
            집·회사 등 어느 PC에서 열어도 내 커리큘럼 길과 풀이 기록이 그대로 이어집니다.
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14, alignItems: 'center' }}>
            {nextProblem && (
              <button className="btn btn-primary" onClick={() => onStartProblem(nextProblem)}>
                <Play size={14} /> 다음 문제 이어 풀기: #{nextProblem.id} {nextProblem.title}
              </button>
            )}

            {githubConfigured ? (
              <button className="btn btn-blue" onClick={onSyncCloud} disabled={isSyncing}>
                <RefreshCw size={14} /> {isSyncing ? '동기화 중...' : 'GitHub 클라우드 동기화'}
              </button>
            ) : (
              <button className="btn" style={{ borderColor: 'var(--warning)', color: 'var(--warning)' }} onClick={onOpenSettings}>
                <Cloud size={14} /> GitHub 연동하면 어느 PC에서나 자동 동기화
              </button>
            )}

            {lastSyncedAt && (
              <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                최근 동기화: {new Date(lastSyncedAt).toLocaleTimeString('ko-KR')}
              </span>
            )}
          </div>
        </div>

        <div className="stats-box">
          <div className="stat-item">
            <div className="stat-value">
              {solvedCount}/{myPath.length}
            </div>
            <div className="stat-label">내 길 완료 ({pct}%)</div>
          </div>
        </div>
      </div>

      {/* 커스텀 문제 추가 + 기본 트랙 원클릭 담기 */}
      <div
        className="track-section"
        style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}
      >
        <div style={{ fontWeight: 700, fontSize: 14 }}>내 커리큘럼 길에 문제 추가하기</div>

        <form onSubmit={handleAddCustom} style={{ display: 'grid', gridTemplateColumns: '1fr 220px auto', gap: 8 }}>
          <input
            className="input"
            placeholder="프로그래머스 문제 URL 또는 번호 입력 (예: 42586)"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
          />
          <input
            className="input"
            placeholder="문제 이름 (선택, 예: 기능개발)"
            value={customTitle}
            onChange={(e) => setCustomTitle(e.target.value)}
          />
          <button type="submit" className="btn btn-blue">
            <Plus size={14} /> 내 길에 추가
          </button>
        </form>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>추천 C# 트랙 통째로 담기:</span>
          {CSHARP_CURRICULUM.map((track) => (
            <button
              key={track.id}
              className="btn btn-sm"
              onClick={() => handleLoadTrack(track.id)}
            >
              + {track.title.split('.')[0]} ({track.levelRange})
            </button>
          ))}
        </div>
      </div>

      {/* 내 커리큘럼 로드맵 스텝 리스트 */}
      <section className="track-section">
        <div className="track-header">
          <div>
            <div className="track-title">진행 중인 로드맵 ({myPath.length}문제)</div>
            <div className="track-subtitle">순서를 위/아래로 조정하거나 클릭해서 바로 풀 수 있습니다.</div>
          </div>
          <div className="progress-wrap">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
            <span style={{ fontSize: 12, color: 'var(--text-secondary)', minWidth: 44, textAlign: 'right' }}>
              {pct}%
            </span>
          </div>
        </div>

        {myPath.length === 0 ? (
          <div style={{ padding: '36px 20px', textAlign: 'center', color: 'var(--text-secondary)' }}>
            <p style={{ marginBottom: 12 }}>아직 내 커리큘럼 길에 담긴 문제가 없습니다.</p>
            <p style={{ fontSize: 12.5 }}>
              위에서 <b>추천 C# 트랙</b>을 담거나, <b>[전체 커리큘럼]</b> 탭에서 원하는 문제를 담아 나만의 길을 만들어 보세요!
            </p>
          </div>
        ) : (
          <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {myPath.map((item, idx) => {
              const rec = solvedRecords[item.id];
              const isNext = nextProblem?.id === item.id;
              return (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    padding: '12px 14px',
                    background: isNext ? 'rgba(31, 111, 235, 0.1)' : 'var(--bg-base)',
                    border: `1px solid ${
                      rec
                        ? 'rgba(63, 185, 80, 0.45)'
                        : isNext
                          ? 'var(--accent)'
                          : 'var(--border)'
                    }`,
                    borderRadius: 8,
                  }}
                >
                  <div
                    style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, cursor: 'pointer' }}
                    onClick={() => onStartProblem(item)}
                  >
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        background: rec ? 'var(--success)' : isNext ? 'var(--accent)' : 'var(--bg-elevated)',
                        color: rec || isNext ? '#fff' : 'var(--text-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 12,
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      {rec ? <CheckCircle2 size={16} /> : idx + 1}
                    </div>

                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span className="level-badge level-2">{item.level}</span>
                        <span style={{ fontWeight: 600 }}>
                          #{item.id} {item.title}
                        </span>
                        <span className="category-tag">{item.category}</span>
                        {isNext && (
                          <span
                            style={{
                              fontSize: 11,
                              color: 'var(--accent)',
                              fontWeight: 700,
                            }}
                          >
                            ← 다음 차례
                          </span>
                        )}
                        {rec?.pushedToGithub && (
                          <span title="GitHub 푸쉬 완료" style={{ color: 'var(--purple)', display: 'inline-flex' }}>
                            <Github size={14} />
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 3 }}>
                        {item.hint}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <button className="btn btn-sm btn-primary" onClick={() => onStartProblem(item)}>
                      풀기
                    </button>
                    <button
                      className="btn btn-sm btn-icon"
                      disabled={idx === 0}
                      onClick={() => moveItem(idx, -1)}
                      title="위로 이동"
                    >
                      <ArrowUp size={13} />
                    </button>
                    <button
                      className="btn btn-sm btn-icon"
                      disabled={idx === myPath.length - 1}
                      onClick={() => moveItem(idx, 1)}
                      title="아래로 이동"
                    >
                      <ArrowDown size={13} />
                    </button>
                    <button
                      className="btn btn-sm btn-icon"
                      style={{ color: 'var(--danger)' }}
                      onClick={() => removeItem(item.id)}
                      title="내 길에서 제거"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
