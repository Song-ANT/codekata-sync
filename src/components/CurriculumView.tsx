import React, { useMemo, useState } from 'react';
import { Bookmark, BookmarkCheck, CheckCircle2, Github, PlayCircle, Search } from 'lucide-react';
import { CSHARP_CURRICULUM } from '../../shared/curriculum';
import type { CurriculumProblem, MyPathItem, SolvedRecord } from '../../shared/types';

interface Props {
  solvedRecords: Record<string, SolvedRecord>;
  myPath: MyPathItem[];
  onToggleMyPath: (problem: CurriculumProblem) => void;
  onSelectProblem: (problem: CurriculumProblem) => void;
  onOpenCustomUrl: (url: string) => void;
}

export const CurriculumView: React.FC<Props> = ({
  solvedRecords,
  myPath,
  onToggleMyPath,
  onSelectProblem,
  onOpenCustomUrl,
}) => {
  const [levelFilter, setLevelFilter] = useState<string>('ALL');
  const [customUrl, setCustomUrl] = useState('');

  const allProblems = useMemo(
    () => CSHARP_CURRICULUM.flatMap((t) => t.problems),
    []
  );

  const totalCount = allProblems.length;
  const solvedCount = allProblems.filter((p) => Boolean(solvedRecords[p.id])).length;
  const pushedCount = Object.values(solvedRecords).filter((r) => r.pushedToGithub).length;

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customUrl.trim();
    if (!trimmed) return;
    const url = /^\d+$/.test(trimmed)
      ? `https://school.programmers.co.kr/learn/courses/30/lessons/${trimmed}`
      : trimmed;
    onOpenCustomUrl(url);
  };

  return (
    <div className="curriculum-page">
      <div className="hero-card">
        <div style={{ flex: 1, minWidth: 320 }}>
          <div className="hero-title">C# 프로그래머스 단계별 코드카타 커리큘럼</div>
          <div className="hero-sub">
            Lv.0 기초 문법부터 Lv.3 실전 알고리즘까지 C# 지원 문제로 구성했습니다.
            <br />
            문제를 선택하면 내장 웹뷰에서 자동으로 파싱하고, VS Code 연동 · 로컬 C# 테스트 · GitHub Public 포트폴리오 푸쉬까지 이어집니다.
          </div>

          <form className="url-loader" onSubmit={handleCustomSubmit}>
            <input
              className="input"
              placeholder="프로그래머스 문제 URL 또는 문제 번호 직접 입력 (예: 42586)"
              value={customUrl}
              onChange={(e) => setCustomUrl(e.target.value)}
            />
            <button type="submit" className="btn btn-blue">
              <Search size={14} /> 바로 열기
            </button>
          </form>
        </div>

        <div className="stats-box">
          <div className="stat-item">
            <div className="stat-value">
              {solvedCount}/{totalCount}
            </div>
            <div className="stat-label">커리큘럼 완료</div>
          </div>
          <div className="stat-item">
            <div className="stat-value" style={{ color: 'var(--success)' }}>
              {pushedCount}
            </div>
            <div className="stat-label">GitHub 푸쉬</div>
          </div>
        </div>
      </div>

      <div className="filter-bar">
        <span style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 600 }}>난이도 필터:</span>
        {['ALL', 'Lv.0', 'Lv.1', 'Lv.2', 'Lv.3'].map((lv) => (
          <button
            key={lv}
            className={`btn btn-sm ${levelFilter === lv ? 'btn-blue' : ''}`}
            onClick={() => setLevelFilter(lv)}
          >
            {lv === 'ALL' ? '전체' : lv}
          </button>
        ))}
      </div>

      {CSHARP_CURRICULUM.map((track) => {
        const visibleProblems =
          levelFilter === 'ALL'
            ? track.problems
            : track.problems.filter((p) => p.level === levelFilter);

        if (visibleProblems.length === 0) return null;

        const trackSolved = track.problems.filter((p) => Boolean(solvedRecords[p.id])).length;
        const pct = Math.round((trackSolved / track.problems.length) * 100);

        return (
          <section key={track.id} className="track-section">
            <div className="track-header">
              <div>
                <div className="track-title">{track.title}</div>
                <div className="track-subtitle">
                  {track.subtitle} · {track.levelRange}
                </div>
              </div>
              <div className="progress-wrap">
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>
                <span style={{ fontSize: 12, color: 'var(--text-secondary)', minWidth: 52, textAlign: 'right' }}>
                  {trackSolved}/{track.problems.length} ({pct}%)
                </span>
              </div>
            </div>

            <div className="problem-grid">
              {visibleProblems.map((prob) => {
                const record = solvedRecords[prob.id];
                const lvNum = prob.level.replace('Lv.', '');
                return (
                  <div
                    key={prob.id}
                    className={`problem-card ${record ? 'solved' : ''}`}
                    onClick={() => onSelectProblem(prob)}
                  >
                    <div className="problem-card-top">
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span className={`level-badge level-${lvNum}`}>{prob.level}</span>
                        <span className="category-tag">{prob.category}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                        {record?.pushedToGithub && (
                          <span title="GitHub 푸쉬 완료" style={{ color: 'var(--purple)' }}>
                            <Github size={14} />
                          </span>
                        )}
                        {record ? (
                          <CheckCircle2 size={16} color="var(--success)" />
                        ) : (
                          <PlayCircle size={16} color="var(--text-muted)" />
                        )}
                      </div>
                    </div>

                    <div className="problem-card-title">
                      #{prob.id} {prob.title}
                    </div>
                    <div className="problem-card-hint">{prob.hint}</div>

                    <div
                      style={{
                        marginTop: 'auto',
                        paddingTop: 8,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: 11.5,
                        color: 'var(--accent)',
                      }}
                    >
                      <span>문제 풀기 →</span>
                      <button
                        className="btn btn-sm"
                        style={{
                          padding: '2px 8px',
                          fontSize: 11,
                          color: myPath.some((m) => m.id === prob.id) ? 'var(--success)' : 'var(--text-secondary)',
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleMyPath(prob);
                        }}
                      >
                        {myPath.some((m) => m.id === prob.id) ? (
                          <>
                            <BookmarkCheck size={12} /> 내 길에 담김
                          </>
                        ) : (
                          <>
                            <Bookmark size={12} /> 내 길에 담기
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
};
