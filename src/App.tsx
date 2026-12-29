import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  GitBranch,
  Moon,
  RefreshCw,
  Settings,
  Sun,
} from 'lucide-react';
import { CSHARP_CURRICULUM } from '../shared/curriculum';
import type {
  AppSettings,
  CurriculumProblem,
  EnvStatus,
  MyPathItem,
  ParsedProblem,
  SolvedRecord,
} from '../shared/types';
import { SettingsModal } from './components/SettingsModal';
import { TrailDrawer } from './components/TrailDrawer';
import { WorkspaceView } from './components/WorkspaceView';

const DAILY_XP_GOAL = 25;

export const App: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<'trails' | 'mypath'>('trails');
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [envStatus, setEnvStatus] = useState<EnvStatus | null>(null);
  const [solvedRecords, setSolvedRecords] = useState<Record<string, SolvedRecord>>({});
  const [myPath, setMyPath] = useState<MyPathItem[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [webviewPreloadPath, setWebviewPreloadPath] = useState('');
  const [installingDotnet, setInstallingDotnet] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const [activeTarget, setActiveTarget] = useState<CurriculumProblem | MyPathItem>(
    CSHARP_CURRICULUM[0].problems[0]
  );

  const [toast, setToast] = useState<{ msg: string; type: 'info' | 'success' | 'error' } | null>(null);

  const notify = useCallback((msg: string, type: 'info' | 'success' | 'error' = 'info') => {
    setToast({ msg, type });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  const syncWithCloud = useCallback(
    async (silent = false) => {
      setIsSyncing(true);
      const res = await window.codekata.syncCloud();
      setIsSyncing(false);
      if (res.success) {
        if (res.myPath) setMyPath(res.myPath);
        if (res.solvedRecords) setSolvedRecords(res.solvedRecords);
        if (!silent) notify(res.message, 'success');
      } else if (!silent) {
        notify(res.message, 'error');
      }
    },
    [notify]
  );

  useEffect(() => {
    async function bootstrap() {
      const [s, env, solved, savedPath, preload] = await Promise.all([
        window.codekata.getSettings(),
        window.codekata.checkEnv(),
        window.codekata.getSolvedRecords(),
        window.codekata.getMyPath(),
        window.codekata.getWebviewPreloadPath(),
      ]);
      setSettings(s);
      setTheme(s.theme || 'dark');
      setEnvStatus(env);
      setSolvedRecords(solved);
      setMyPath(savedPath);
      setWebviewPreloadPath(preload);

      if (s.githubToken.trim() && s.githubRepo.trim()) {
        syncWithCloud(true);
      }
    }
    bootstrap();
  }, [syncWithCloud]);

  // 현재 문제가 속한 Trail / Chapter / Lesson 컨텍스트 찾기
  const currentContext = useMemo(() => {
    for (const trail of CSHARP_CURRICULUM) {
      for (const chapter of trail.chapters) {
        for (const lesson of chapter.lessons) {
          const idx = lesson.problems.findIndex((p) => p.id === activeTarget.id);
          if (idx !== -1) {
            return {
              trailTitle: trail.title,
              chapterTitle: chapter.title,
              lessonTitle: lesson.title,
              siblings: lesson.problems as (CurriculumProblem | MyPathItem)[],
              currentIdx: idx,
            };
          }
        }
      }
    }
    const pathIdx = myPath.findIndex((m) => m.id === activeTarget.id);
    if (pathIdx !== -1) {
      return {
        trailTitle: '내 커리큘럼 길',
        chapterTitle: 'My Learning Path',
        lessonTitle: `내 길 (${myPath.length}문제)`,
        siblings: myPath as (CurriculumProblem | MyPathItem)[],
        currentIdx: pathIdx,
      };
    }
    return {
      trailTitle: CSHARP_CURRICULUM[0].title,
      chapterTitle: CSHARP_CURRICULUM[0].chapters[0].title,
      lessonTitle: CSHARP_CURRICULUM[0].chapters[0].lessons[0].title,
      siblings: CSHARP_CURRICULUM[0].chapters[0].lessons[0].problems as (CurriculumProblem | MyPathItem)[],
      currentIdx: 0,
    };
  }, [activeTarget.id, myPath]);

  // 오늘 획득 XP 계산
  const todayXp = useMemo(() => {
    const todayStr = new Date().toISOString().slice(0, 10);
    const allProbs = new Map(
      CSHARP_CURRICULUM.flatMap((t) => t.problems).map((p) => [p.id, p.xp])
    );
    return Object.values(solvedRecords).reduce((acc, rec) => {
      if (rec.solvedAt && rec.solvedAt.startsWith(todayStr)) {
        return acc + (allProbs.get(rec.problemId) ?? 15);
      }
      return acc;
    }, 0);
  }, [solvedRecords]);

  const xpRemaining = Math.max(0, DAILY_XP_GOAL - todayXp);
  const xpPct = Math.min(100, Math.round((todayXp / DAILY_XP_GOAL) * 100));

  const handleUpdateMyPath = async (next: MyPathItem[]) => {
    const saved = await window.codekata.saveMyPath(next);
    setMyPath(saved);
  };

  const handleToggleMyPathFor = async (prob: CurriculumProblem | MyPathItem) => {
    const exists = myPath.some((m) => m.id === prob.id);
    if (exists) {
      await handleUpdateMyPath(myPath.filter((m) => m.id !== prob.id));
      notify(`"${prob.title}" 문제를 내 커리큘럼 길에서 제거했습니다.`, 'info');
    } else {
      const item: MyPathItem = {
        id: prob.id,
        title: prob.title,
        level: prob.level,
        category: prob.category,
        url: prob.url,
        hint: prob.hint,
        addedAt: new Date().toISOString(),
      };
      await handleUpdateMyPath([...myPath, item]);
      notify(`"${prob.title}" 문제를 내 커리큘럼 길에 담았습니다.`, 'success');
    }
  };

  const handleToggleTheme = async () => {
    const next: 'dark' | 'light' = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    const saved = await window.codekata.saveSettings({ theme: next });
    setSettings(saved);
  };

  const handleSaveSettings = async (next: AppSettings) => {
    const saved = await window.codekata.saveSettings(next);
    setSettings(saved);
    const env = await window.codekata.checkEnv();
    setEnvStatus(env);
    notify('설정이 저장되었습니다.', 'success');
    if (saved.githubToken.trim() && saved.githubRepo.trim()) {
      syncWithCloud(false);
    }
  };

  const handleInstallDotnet = async () => {
    setInstallingDotnet(true);
    notify('.NET 8 SDK를 설치하고 있습니다. 잠시만 기다려 주세요...', 'info');
    const res = await window.codekata.installDotnet();
    setInstallingDotnet(false);
    if (res.ok) {
      const env = await window.codekata.checkEnv();
      setEnvStatus(env);
      notify(res.message, 'success');
    } else {
      notify(res.message, 'error');
    }
  };

  const handleMarkSolved = async (problem: ParsedProblem, pushed: boolean, githubUrl?: string) => {
    const existing = solvedRecords[problem.id];
    const updated = await window.codekata.markSolved({
      problemId: problem.id,
      title: problem.title,
      level: problem.level,
      solvedAt: new Date().toISOString(),
      pushedToGithub: pushed || Boolean(existing?.pushedToGithub),
      githubUrl: githubUrl || existing?.githubUrl,
    });
    setSolvedRecords(updated);
  };

  const goStep = (delta: -1 | 1) => {
    const targetIdx = currentContext.currentIdx + delta;
    if (targetIdx >= 0 && targetIdx < currentContext.siblings.length) {
      setActiveTarget(currentContext.siblings[targetIdx]);
    }
  };

  return (
    <div className="app-shell">
      {/* ==================== 상단 헤더바 (코드트리 스타일) ==================== */}
      <header className="ct-header">
        <div className="ct-header-left">
          <button
            className="ct-trail-trigger"
            onClick={() => {
              setDrawerMode('trails');
              setDrawerOpen(true);
            }}
            title="모든 Trail 및 커리큘럼 드로어 열기"
          >
            <GitBranch size={18} color="var(--lt-text)" />
            <div className="ct-trail-meta">
              <span className="ct-trail-small">{currentContext.trailTitle}</span>
              <span className="ct-trail-chapter">{currentContext.chapterTitle}</span>
            </div>
          </button>

          <div className="ct-divider-v" />

          {/* Lesson 제목 + 새싹 스텝바 + < > 이동 */}
          <div className="ct-stepper-wrap">
            <span className="ct-lesson-label">{currentContext.lessonTitle}</span>
            <div className="ct-sprout-row">
              {currentContext.siblings.map((prob) => {
                const isSolved = Boolean(solvedRecords[prob.id]);
                const isCurrent = prob.id === activeTarget.id;
                return (
                  <button
                    key={prob.id}
                    className={`ct-sprout-btn ${isCurrent ? 'active' : ''}`}
                    title={`${prob.title} (${isSolved ? '완료' : '미완료'})`}
                    onClick={() => setActiveTarget(prob)}
                  >
                    {isSolved ? '🌱' : '🌰'}
                  </button>
                );
              })}

              <div className="ct-nav-arrows">
                <button
                  className="ct-arrow-btn"
                  disabled={currentContext.currentIdx <= 0}
                  onClick={() => goStep(-1)}
                  title="이전 문제"
                >
                  <ChevronLeft size={14} />
                </button>
                <button
                  className="ct-arrow-btn"
                  disabled={currentContext.currentIdx >= currentContext.siblings.length - 1}
                  onClick={() => goStep(1)}
                  title="다음 문제"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 우측: 오늘의 XP 목표 바 + 내 길 버튼 + 동기화 + 설정 */}
        <div className="ct-header-right">
          <div className="ct-xp-box">
            <div className="ct-xp-text">
              <span>
                {xpRemaining > 0
                  ? `오늘 목표 달성까지 ${xpRemaining}XP 남았어요!`
                  : '🎉 오늘 XP 목표 달성!'}
              </span>
              <strong>
                {todayXp}/{DAILY_XP_GOAL} XP
              </strong>
            </div>
            <div className="ct-xp-bar">
              <div className="ct-xp-fill" style={{ width: `${xpPct}%` }} />
            </div>
          </div>

          <button
            className="btn btn-sm"
            onClick={() => {
              setDrawerMode('mypath');
              setDrawerOpen(true);
            }}
          >
            <Compass size={14} color="var(--blue)" /> 내 길 ({myPath.length})
          </button>

          {settings?.githubToken && settings?.githubRepo && (
            <button
              className="btn btn-sm"
              onClick={() => syncWithCloud(false)}
              disabled={isSyncing}
              title="GitHub 클라우드 동기화"
            >
              <RefreshCw size={13} />
            </button>
          )}

          <button
            className="btn btn-sm"
            onClick={handleToggleTheme}
            title={theme === 'dark' ? '라이트 테마로 전환' : '차콜 다크 테마로 전환'}
          >
            {theme === 'dark' ? <Sun size={14} color="#f59e0b" /> : <Moon size={14} color="#4f46e5" />}
            {theme === 'dark' ? '라이트' : '차콜'}
          </button>

          <button className="btn btn-sm" onClick={() => setSettingsOpen(true)}>
            <Settings size={14} /> 설정
          </button>
        </div>
      </header>

      {/* .NET SDK 미설치 시 상단 안내 배너 */}
      {envStatus && !envStatus.dotnetAvailable && (
        <div
          style={{
            background: '#fef3c7',
            borderBottom: '1px solid #f59e0b',
            padding: '7px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: 12.5,
            color: '#92400e',
          }}
        >
          <span>⚠️ C# 로컬 테스트 실행에 필요한 <b>.NET 8 SDK</b>가 설치되어 있지 않습니다.</span>
          <button className="btn btn-sm btn-primary" onClick={handleInstallDotnet} disabled={installingDotnet}>
            {installingDotnet ? '설치 중...' : '.NET 8 SDK 자동 설치'}
          </button>
        </div>
      )}

      {/* ==================== 메인 분할 워크스페이스 ==================== */}
      <main className="main-content">
        {settings && (
          <WorkspaceView
            key={activeTarget.url}
            activeTarget={activeTarget}
            settings={settings}
            webviewPreloadPath={webviewPreloadPath}
            inMyPath={myPath.some((m) => m.id === activeTarget.id)}
            onToggleMyPath={() => handleToggleMyPathFor(activeTarget)}
            onNotify={notify}
            onMarkSolved={handleMarkSolved}
          />
        )}
      </main>

      {/* ==================== 좌측 슬라이드 Trail 드로어 ==================== */}
      <TrailDrawer
        open={drawerOpen}
        initialMode={drawerMode}
        activeProblemId={activeTarget.id}
        solvedRecords={solvedRecords}
        myPath={myPath}
        isSyncing={isSyncing}
        githubConfigured={Boolean(settings?.githubToken && settings?.githubRepo)}
        onClose={() => setDrawerOpen(false)}
        onSelectProblem={(p) => setActiveTarget(p)}
        onToggleMyPath={(p) => handleToggleMyPathFor(p)}
        onUpdateMyPath={handleUpdateMyPath}
        onSyncCloud={() => syncWithCloud(false)}
      />

      {settingsOpen && settings && (
        <SettingsModal
          settings={settings}
          envStatus={envStatus}
          onClose={() => setSettingsOpen(false)}
          onSave={handleSaveSettings}
        />
      )}

      {toast && <div className={`toast-banner ${toast.type}`}>{toast.msg}</div>}
    </div>
  );
};
