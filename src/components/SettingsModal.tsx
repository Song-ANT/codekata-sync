import React, { useState } from 'react';
import { CheckCircle2, FolderOpen, Github, X, AlertTriangle } from 'lucide-react';
import type { AppSettings, EnvStatus } from '../../shared/types';

interface Props {
  settings: AppSettings;
  envStatus: EnvStatus | null;
  onClose: () => void;
  onSave: (next: AppSettings) => Promise<void>;
}

export const SettingsModal: React.FC<Props> = ({
  settings,
  envStatus,
  onClose,
  onSave,
}) => {
  const [form, setForm] = useState<AppSettings>({ ...settings });
  const [testing, setTesting] = useState(false);
  const [installingDotnet, setInstallingDotnet] = useState(false);
  const [testMsg, setTestMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const handleBrowseFolder = async () => {
    const picked = await window.codekata.selectFolder();
    if (picked) {
      setForm((prev) => ({ ...prev, workspaceDir: picked }));
    }
  };

  const handleTestGithub = async () => {
    setTesting(true);
    setTestMsg(null);
    const res = await window.codekata.testGithub(form);
    setTestMsg({ ok: res.ok, text: res.message });
    if (res.ok && res.login && !form.githubOwner.trim()) {
      setForm((prev) => ({ ...prev, githubOwner: res.login || prev.githubOwner }));
    }
    setTesting(false);
  };

  const handleSave = async () => {
    await onSave(form);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-title">
          <span>환경 및 GitHub 연동 설정</span>
          <button className="btn btn-icon" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        {/* 로컬 환경 진단 */}
        <div
          style={{
            background: 'var(--bg-base)',
            border: '1px solid var(--border)',
            borderRadius: 8,
            padding: 12,
            marginBottom: 16,
            fontSize: 12.5,
          }}
        >
          <div style={{ fontWeight: 700, marginBottom: 8 }}>PC 로컬 실행 환경 상태</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>.NET SDK (C# 로컬 테스트 실행)</span>
              {envStatus?.dotnetAvailable ? (
                <span style={{ color: 'var(--success)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <CheckCircle2 size={14} /> v{envStatus.dotnetVersion}
                </span>
              ) : (
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    className="btn btn-sm btn-primary"
                    disabled={installingDotnet}
                    onClick={async () => {
                      setInstallingDotnet(true);
                      const res = await window.codekata.installDotnet();
                      setInstallingDotnet(false);
                      setTestMsg({ ok: res.ok, text: res.message });
                    }}
                  >
                    {installingDotnet ? '설치 중...' : '자동 설치'}
                  </button>
                  <button
                    className="btn btn-sm"
                    style={{ color: 'var(--warning)' }}
                    onClick={() => window.codekata.openExternal('https://dotnet.microsoft.com/download')}
                  >
                    <AlertTriangle size={13} /> 직접 다운로드
                  </button>
                </div>
              )}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>VS Code CLI (`code`)</span>
              <span style={{ color: envStatus?.vscodeAvailable ? 'var(--success)' : 'var(--warning)' }}>
                {envStatus?.vscodeAvailable ? '연동 가능' : 'vscode:// 프로토콜 폴백 사용'}
              </span>
            </div>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">로컬 코드카타 워크스페이스 폴더</label>
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              className="input"
              value={form.workspaceDir}
              onChange={(e) => setForm({ ...form, workspaceDir: e.target.value })}
            />
            <button className="btn" onClick={handleBrowseFolder}>
              <FolderOpen size={14} /> 찾기
            </button>
          </div>
          <div className="form-hint">
            문제별 C# 프로젝트(`.csproj`, `Solution.cs`, `testcases.json`)가 이 폴더에 자동 생성됩니다.
          </div>
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '16px 0' }} />

        <div className="form-group">
          <label className="form-label">GitHub Personal Access Token (PAT)</label>
          <input
            className="input"
            type="password"
            placeholder="ghp_... 또는 github_pat_..."
            value={form.githubToken}
            onChange={(e) => setForm({ ...form, githubToken: e.target.value })}
          />
          <div className="form-hint">
            GitHub Settings → Developer settings → Personal access tokens 에서 `repo` 권한(또는 Fine-grained Contents Read/Write)으로 발급하세요.
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 100px', gap: 10 }}>
          <div className="form-group">
            <label className="form-label">GitHub 아이디 (Owner)</label>
            <input
              className="input"
              placeholder="비우면 자동 감지"
              value={form.githubOwner}
              onChange={(e) => setForm({ ...form, githubOwner: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">저장소 이름 (Public 권장)</label>
            <input
              className="input"
              placeholder="예: codekata-csharp"
              value={form.githubRepo}
              onChange={(e) => setForm({ ...form, githubRepo: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">브랜치</label>
            <input
              className="input"
              value={form.githubBranch}
              onChange={(e) => setForm({ ...form, githubBranch: e.target.value })}
            />
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
          <button
            className="btn btn-sm btn-blue"
            onClick={async () => {
              setTesting(true);
              const gh = await window.codekata.detectGhAuth();
              if (gh.ok && gh.token) {
                setForm((prev) => ({
                  ...prev,
                  githubToken: gh.token!,
                  githubOwner: gh.login || prev.githubOwner,
                }));
                setTestMsg({ ok: true, text: gh.message });
              } else {
                setTestMsg({ ok: false, text: gh.message });
              }
              setTesting(false);
            }}
            disabled={testing}
          >
            <Github size={14} /> PC GitHub CLI(gh)에서 자동 불러오기
          </button>
          <button className="btn btn-sm" onClick={handleTestGithub} disabled={testing}>
            <Github size={14} /> {testing ? '확인 중...' : 'GitHub 연결 테스트'}
          </button>
          {testMsg && (
            <span style={{ fontSize: 12, color: testMsg.ok ? 'var(--green)' : 'var(--red)', width: '100%' }}>
              {testMsg.text}
            </span>
          )}
        </div>

        <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13 }}>
            <input
              type="checkbox"
              checked={form.autoRunOnSave}
              onChange={(e) => setForm({ ...form, autoRunOnSave: e.target.checked })}
            />
            VS Code에서 `Solution.cs` 저장 시 로컬 C# 테스트 자동 실행
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13 }}>
            <input
              type="checkbox"
              checked={form.autoPushOnPass}
              onChange={(e) => setForm({ ...form, autoPushOnPass: e.target.checked })}
            />
            프로그래머스 채점 통과 감지 시 자동으로 GitHub에 푸쉬
          </label>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 18 }}>
          <button className="btn" onClick={onClose}>
            취소
          </button>
          <button className="btn btn-primary" onClick={handleSave}>
            설정 저장
          </button>
        </div>
      </div>
    </div>
  );
};
