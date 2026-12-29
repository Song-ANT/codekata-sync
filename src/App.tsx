import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Code2,
  Compass,
  RefreshCw,
  Settings,
  Terminal,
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
import { CurriculumView } from './components/CurriculumView';
import { MyPathView } from './components/MyPathView';
import { SettingsModal } from './components/SettingsModal';
import { WorkspaceView } from './components/WorkspaceView';

export const App: React.FC = () => {
  const [view, setView] = useState<'mypath' | 'curriculum' | 'workspace'>('mypath');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [envStatus, setEnvStatus] = useState<EnvStatus | null>(null);
  const [solvedRecords, setSolvedRecords] = useState<Record<string, SolvedRecord>>({});
  const [myPath, setMyPath] = useState<MyPathItem[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [webviewPreloadPath, setWebviewPreloadPath] = useState('');
  const [installingDotnet, setInstallingDotnet] = useState(false);
  const [activeTarget, setActiveTarget] = useState<
    CurriculumProblem | { url: string; id: string; title: string; level: string; category: string }
  >(CSHARP_CURRICULUM[0].problems[0]);

  const [toast, setToast] = useState<{ msg: string; type: 'info' | 'success' | 'error' } | null>(null);

  const notify = useCallback((msg: string, type: 'info' | 'success' | 'error' = 'info') => {
    setToast({ msg, type });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4200);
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
        setLastSyncedAt(res.syncedAt || new Date().toISOString());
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

  const handleUpdateMyPath = async (next: MyPathItem[]) => {
    const saved = await window.codekata.saveMyPath(next);
    setMyPath(saved);
  };

  const handleToggleMyPath = async (prob: CurriculumProblem) => {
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

  const handleSelectProblem = (problem: CurriculumProblem | MyPathItem) => {
    setActiveTarget(problem);
    setView('workspace');
  };

  const handleOpenCustomUrl = (url: string) => {
    const idMatch = url.match(/lessons\/(\d+)/);
    setActiveTarget({
      id: idMatch ? idMatch[1] : String(Date.now()),
      title: '프로그래머스 문제',
      level: 'Custom',
      category: '자유 문제',
      url,
    });
    setView('workspace');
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
    notify('.NET 8 SDK를 다운로드 및 설치하고 있습니다. 잠시만 기다려 주세요...', 'info');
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

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <Terminal size={18} color="var(--accent)" />
          <span>CodeKata Sync</span>
          <span className="brand-badge">C# · Programmers</span>
        </div>

        <nav className="nav-tabs">
          <button
            className={`nav-tab ${view === 'mypath' ? 'active' : ''}`}
            onClick={() => setView('mypath')}
          >
            <Compass size={15} /> 내 커리큘럼 길 ({myPath.length})
          </button>
          <button
            className={`nav-tab ${view === 'curriculum' ? 'active' : ''}`}
            onClick={() => setView('curriculum')}
          >
            <BookOpen size={15} /> 전체 커리큘럼
          </button>
          <button
            className={`nav-tab ${view === 'workspace' ? 'active' : ''}`}
            onClick={() => setView('workspace')}
          >
            <Code2 size={15} /> 문제 풀이 워크스페이스
          </button>
        </nav>

        <div className="topbar-right">
          {settings?.githubToken && settings?.githubRepo && (
            <button
              className="btn btn-sm"
              onClick={() => syncWithCloud(false)}
              disabled={isSyncing}
              title="GitHub 클라우드와 내 커리큘럼 길 및 완료 기록 동기화"
            >
              <RefreshCw size={13} /> {isSyncing ? '동기화 중...' : '동기화'}
            </button>
          )}
          {envStatus && (
            <span
              className={`status-pill ${envStatus.dotnetAvailable ? 'ok' : 'warn'}`}
              onClick={() => !envStatus.dotnetAvailable && setSettingsOpen(true)}
              title={envStatus.dotnetAvailable ? '.NET SDK 준비됨' : '클릭하여 .NET SDK 설치 안내 확인'}
            >
              {envStatus.dotnetAvailable ? (
                <>
                  <CheckCircle2 size={13} /> .NET {envStatus.dotnetVersion}
                </>
              ) : (
                <>
                  <AlertTriangle size={13} /> .NET 미설치
                </>
              )}
            </span>
          )}

          <button className="btn btn-sm" onClick={() => setSettingsOpen(true)}>
            <Settings size={14} /> 설정
          </button>
        </div>
      </header>

      <main className="main-content">
        {envStatus && !envStatus.dotnetAvailable && (
          <div
            style={{
              background: 'rgba(210, 153, 34, 0.14)',
              borderBottom: '1px solid rgba(210, 153, 34, 0.45)',
              padding: '8px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              fontSize: 13,
            }}
          >
            <span>
              ⚠️ C# 로컬 테스트 실행에 필요한 <b>.NET 8 SDK</b>가 아직 설치되어 있지 않습니다.
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                className="btn btn-sm btn-primary"
                onClick={handleInstallDotnet}
                disabled={installingDotnet}
              >
                {installingDotnet ? '설치 중...' : '.NET 8 SDK 자동 설치'}
              </button>
              <button
                className="btn btn-sm"
                onClick={() => window.codekata.openExternal('https://dotnet.microsoft.com/download')}
              >
                직접 다운로드
              </button>
            </div>
          </div>
        )}
        {view === 'mypath' ? (
          <MyPathView
            myPath={myPath}
            solvedRecords={solvedRecords}
            isSyncing={isSyncing}
            lastSyncedAt={lastSyncedAt}
            githubConfigured={Boolean(settings?.githubToken && settings?.githubRepo)}
            onSyncCloud={() => syncWithCloud(false)}
            onOpenSettings={() => setSettingsOpen(true)}
            onUpdateMyPath={handleUpdateMyPath}
            onStartProblem={handleSelectProblem}
          />
        ) : view === 'curriculum' ? (
          <CurriculumView
            solvedRecords={solvedRecords}
            myPath={myPath}
            onToggleMyPath={handleToggleMyPath}
            onSelectProblem={handleSelectProblem}
            onOpenCustomUrl={handleOpenCustomUrl}
          />
        ) : (
          settings && (
            <WorkspaceView
              key={activeTarget.url}
              activeTarget={activeTarget}
              settings={settings}
              webviewPreloadPath={webviewPreloadPath}
              onNotify={notify}
              onMarkSolved={handleMarkSolved}
            />
          )
        )}
      </main>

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
