import { execFile } from 'child_process';
import { Octokit } from '@octokit/rest';
import type {
  AppSettings,
  CloudProgressPayload,
  ParsedProblem,
  ProblemNote,
  PushGithubResponse,
  SolvedRecord,
} from '../shared/types';

export function detectGhCliAuth(): Promise<{ ok: boolean; token?: string; login?: string; message: string }> {
  return new Promise((resolve) => {
    execFile('gh', ['auth', 'token'], { timeout: 5000, windowsHide: true }, (err, stdout) => {
      if (err || !stdout.trim()) {
        resolve({
          ok: false,
          message: 'PC에 로그인된 GitHub CLI(gh)를 찾지 못했습니다. 토큰을 직접 입력해 주세요.',
        });
        return;
      }
      const token = stdout.trim();
      execFile(
        'gh',
        ['api', 'user', '--jq', '.login'],
        { timeout: 5000, windowsHide: true },
        (_err2, userOut) => {
          const login = userOut?.trim() || '';
          resolve({
            ok: true,
            token,
            login,
            message: `GitHub CLI(${login || '인증됨'})에서 토큰을 자동으로 불러왔습니다!`,
          });
        }
      );
    });
  });
}

function sanitizeSegment(text: string): string {
  return text
    .replace(/[<>:"/\\|?*]/g, '')
    .replace(/\s+/g, '_')
    .slice(0, 60);
}

function encodePathForMarkdown(p: string): string {
  return p
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/');
}

interface IndexEntry {
  id: string;
  folderName: string;
  title: string;
  level: string;
  category: string;
  url: string;
  solvedDate: string;
  hasNote: boolean;
}

function hasAnyNote(note: ProblemNote): boolean {
  return Boolean(
    note.summary.trim() || note.approach.trim() || note.timeComplexity.trim()
  );
}

export function buildProblemReadme(
  problem: ParsedProblem,
  code: string,
  note: ProblemNote
): string {
  const now = new Date().toISOString().slice(0, 10);
  const constraintsBlock =
    problem.constraints && problem.constraints.length > 0
      ? problem.constraints.map((c) => `- ${c}`).join('\n')
      : '- 제한사항은 원본 문제 링크를 참고해 주세요.';

  const noteLinkLine = hasAnyNote(note)
    ? `- **참고 메모**: [NOTES.md](./NOTES.md)\n`
    : '';

  return `# [프로그래머스] ${problem.id}. ${problem.title}

- **난이도**: \`${problem.level}\`
- **유형**: ${problem.category || '알고리즘'}
- **풀이 언어**: \`C#\`
- **풀이 일자**: ${now}
- **원본 문제 링크**: [프로그래머스에서 문제 보기](${problem.url})
${noteLinkLine}
---

## 제한사항 (요약)

${constraintsBlock}

---

## 내 풀이 (\`Solution.cs\`)

\`\`\`csharp
${code.trim()}
\`\`\`

---

> 저작권 보호를 위해 문제 원문 지문 전체 복제 대신 핵심 정보와 원본 링크, 직접 작성한 C# 풀이 코드 중심으로 기록합니다.
`;
}

export function buildNoteMarkdown(problem: ParsedProblem, note: ProblemNote): string {
  const now = new Date().toISOString().slice(0, 10);
  const parts: string[] = [
    `# 참고 메모 — [프로그래머스] ${problem.id}. ${problem.title}`,
    '',
    `- **작성 일자**: ${now}`,
    `- **원본 문제**: [프로그래머스 #${problem.id}](${problem.url})`,
  ];

  if (note.timeComplexity.trim()) {
    parts.push(`- **시간 복잡도**: \`${note.timeComplexity.trim()}\``);
  }

  if (note.summary.trim()) {
    parts.push('', '## 문제 핵심 요약', '', note.summary.trim());
  }

  if (note.approach.trim()) {
    parts.push('', '## 풀이 접근법 & 회고', '', note.approach.trim());
  }

  parts.push('');
  return parts.join('\n');
}

function buildRootIndexReadme(entries: IndexEntry[]): string {
  const sorted = [...entries].sort((a, b) => b.solvedDate.localeCompare(a.solvedDate));
  const listLines = sorted.map((item) => {
    const baseLink = `./${encodePathForMarkdown(item.folderName)}`;
    const lines = [
      `- **${item.folderName}** (\`${item.level}\` · ${item.category} · ${item.solvedDate})`,
      `  - [문제 내용](${baseLink}/README.md) · [원본 링크](${item.url})`,
      `  - [문제 풀이 (\`Solution.cs\`)](${baseLink}/Solution.cs)`,
    ];
    if (item.hasNote) {
      lines.push(`  - [참고 메모 (\`NOTES.md\`)](${baseLink}/NOTES.md)`);
    }
    return lines.join('\n');
  });

  return `# C# CodeKata Archive

프로그래머스 C# 코드카타 풀이 기록 저장소입니다.  
**CodeKata Sync**로 풀이 완료 시 자동으로 정리·푸쉬됩니다.

---

## 푼 문제 목록 (총 ${sorted.length}문제)

${listLines.length > 0 ? listLines.join('\n\n') : '_아직 푸쉬된 문제가 없습니다._'}
`;
}

export async function testGithubConnection(settings: AppSettings): Promise<{
  ok: boolean;
  login?: string;
  repoFullName?: string;
  isPrivate?: boolean;
  message: string;
}> {
  if (!settings.githubToken.trim()) {
    return { ok: false, message: 'GitHub Personal Access Token을 입력해 주세요.' };
  }
  try {
    const octokit = new Octokit({ auth: settings.githubToken.trim() });
    const { data: user } = await octokit.rest.users.getAuthenticated();
    const owner = settings.githubOwner.trim() || user.login;
    const repo = settings.githubRepo.trim();

    if (!repo) {
      return {
        ok: true,
        login: user.login,
        message: `인증 성공 (${user.login}). 저장소 이름을 입력해 주세요.`,
      };
    }

    try {
      const { data: repoData } = await octokit.rest.repos.get({ owner, repo });
      return {
        ok: true,
        login: user.login,
        repoFullName: repoData.full_name,
        isPrivate: repoData.private,
        message: `연결 성공! (${repoData.full_name}, ${repoData.private ? 'Private' : 'Public'})`,
      };
    } catch {
      return {
        ok: false,
        login: user.login,
        message: `토큰 인증(${user.login})은 성공했지만 저장소 '${owner}/${repo}'를 찾을 수 없습니다. GitHub에서 먼저 저장소를 생성해 주세요.`,
      };
    }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return { ok: false, message: `GitHub 인증 실패: ${msg}` };
  }
}

async function upsertFile(
  octokit: Octokit,
  owner: string,
  repo: string,
  branch: string,
  filePath: string,
  content: string,
  commitMessage: string
): Promise<{ commitUrl?: string; htmlUrl?: string }> {
  let sha: string | undefined;
  try {
    const existing = await octokit.rest.repos.getContent({
      owner,
      repo,
      path: filePath,
      ref: branch,
    });
    if (!Array.isArray(existing.data) && 'sha' in existing.data) {
      sha = existing.data.sha;
    }
  } catch {
    // 신규 파일
  }

  const res = await octokit.rest.repos.createOrUpdateFileContents({
    owner,
    repo,
    branch,
    path: filePath,
    message: commitMessage,
    content: Buffer.from(content, 'utf-8').toString('base64'),
    sha,
  });

  return {
    commitUrl: res.data.commit.html_url,
    htmlUrl: res.data.content?.html_url ?? undefined,
  };
}

export async function pushSolutionToGithub(
  settings: AppSettings,
  problem: ParsedProblem,
  code: string,
  note: ProblemNote
): Promise<PushGithubResponse> {
  if (!settings.githubToken.trim() || !settings.githubRepo.trim()) {
    return {
      success: false,
      message: '설정에서 GitHub Token과 저장소 이름을 먼저 입력해 주세요.',
    };
  }

  try {
    const octokit = new Octokit({ auth: settings.githubToken.trim() });
    const { data: user } = await octokit.rest.users.getAuthenticated();
    const owner = settings.githubOwner.trim() || user.login;
    const repo = settings.githubRepo.trim();
    const branch = settings.githubBranch.trim() || 'main';

    const folderName = `[프로그래머스]_${problem.id}_${sanitizeSegment(problem.title)}`;
    const basePath = folderName;
    const noteWritten = hasAnyNote(note);

    const readmeContent = buildProblemReadme(problem, code, note);
    const commitMsg = `[프로그래머스]_${problem.id}_${problem.title} (C#) 풀이 업로드`;

    // 1) 문제 README.md 업로드
    await upsertFile(
      octokit,
      owner,
      repo,
      branch,
      `${basePath}/README.md`,
      readmeContent,
      `${commitMsg} - 문제 내용`
    );

    // 2) 문제 풀이 Solution.cs 업로드
    const codeRes = await upsertFile(
      octokit,
      owner,
      repo,
      branch,
      `${basePath}/Solution.cs`,
      code,
      `${commitMsg} - 문제 풀이`
    );

    // 3) 요약/회고에 내용이 있으면 참고 NOTES.md 업로드
    if (noteWritten) {
      await upsertFile(
        octokit,
        owner,
        repo,
        branch,
        `${basePath}/NOTES.md`,
        buildNoteMarkdown(problem, note),
        `${commitMsg} - 참고 메모`
      );
    }

    // 4) 루트 README.md (한눈에 보는 전체 인덱스 페이지) 자동 갱신
    const INDEX_JSON_PATH = '.codekata/index.json';
    let entries: IndexEntry[] = [];
    try {
      const idxRes = await octokit.rest.repos.getContent({
        owner,
        repo,
        path: INDEX_JSON_PATH,
        ref: branch,
      });
      if (!Array.isArray(idxRes.data) && 'content' in idxRes.data && idxRes.data.content) {
        entries = JSON.parse(Buffer.from(idxRes.data.content, 'base64').toString('utf-8')) as IndexEntry[];
      }
    } catch {
      entries = [];
    }

    const nextEntry: IndexEntry = {
      id: problem.id,
      folderName,
      title: problem.title,
      level: problem.level || 'Unrated',
      category: problem.category || '알고리즘',
      url: problem.url,
      solvedDate: new Date().toISOString().slice(0, 10),
      hasNote: noteWritten,
    };

    const filtered = entries.filter((e) => e.id !== problem.id);
    filtered.unshift(nextEntry);

    await upsertFile(
      octokit,
      owner,
      repo,
      branch,
      INDEX_JSON_PATH,
      JSON.stringify(filtered, null, 2),
      `${commitMsg} - 인덱스 갱신`
    );

    await upsertFile(
      octokit,
      owner,
      repo,
      branch,
      'README.md',
      buildRootIndexReadme(filtered),
      `${commitMsg} - 루트 README 목록 갱신`
    );

    return {
      success: true,
      message: `GitHub 푸쉬 & 루트 README 목록 갱신 완료! (${folderName})`,
      commitUrl: codeRes.commitUrl,
      fileUrl: codeRes.htmlUrl,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      success: false,
      message: `GitHub 푸쉬 실패: ${msg}`,
    };
  }
}

const PROGRESS_FILE_PATH = '.codekata/progress.json';

export async function pullCloudProgressFromGithub(settings: AppSettings): Promise<{
  ok: boolean;
  message: string;
  payload?: CloudProgressPayload;
}> {
  if (!settings.githubToken.trim() || !settings.githubRepo.trim()) {
    return { ok: false, message: 'GitHub Token과 저장소 이름이 설정되지 않았습니다.' };
  }

  try {
    const octokit = new Octokit({ auth: settings.githubToken.trim() });
    const { data: user } = await octokit.rest.users.getAuthenticated();
    const owner = settings.githubOwner.trim() || user.login;
    const repo = settings.githubRepo.trim();
    const branch = settings.githubBranch.trim() || 'main';

    let payload: CloudProgressPayload = {
      version: 1,
      updatedAt: new Date().toISOString(),
      myPath: [],
      solvedRecords: {},
      notes: {},
    };

    // 1) .codekata/progress.json 불러오기
    try {
      const res = await octokit.rest.repos.getContent({
        owner,
        repo,
        path: PROGRESS_FILE_PATH,
        ref: branch,
      });
      if (!Array.isArray(res.data) && 'content' in res.data && res.data.content) {
        const decoded = Buffer.from(res.data.content, 'base64').toString('utf-8');
        const parsed = JSON.parse(decoded) as CloudProgressPayload;
        payload = {
          version: parsed.version || 1,
          updatedAt: parsed.updatedAt || new Date().toISOString(),
          myPath: Array.isArray(parsed.myPath) ? parsed.myPath : [],
          solvedRecords: parsed.solvedRecords || {},
          notes: parsed.notes || {},
        };
      }
    } catch {
      // 아직 클라우드 진행 파일이 없는 초기 상태
    }

    // 2) 저장소 내 programmers/ 폴더에 이미 푸쉬된 문제들도 스캔해 완료 목록에 자동 반영
    try {
      const tree = await octokit.rest.git.getTree({
        owner,
        repo,
        tree_sha: branch,
        recursive: 'true',
      });
      const discovered: Record<string, SolvedRecord> = { ...payload.solvedRecords };
      for (const item of tree.data.tree) {
        if (!item.path) continue;
        // 신규 구조([프로그래머스]_120802_제목/Solution.cs) 및 구 구조(programmers/Lv.0/120802_제목/Solution.cs) 모두 인식
        const mNew = item.path.match(/^\[프로그래머스\]_(\d+)_([^/]+)\/Solution\.cs$/);
        const mOld = item.path.match(/^programmers\/([^/]+)\/(\d+)_([^/]+)\/Solution\.cs$/);
        if (mNew) {
          const [, problemId, rawTitle] = mNew;
          if (!discovered[problemId]) {
            discovered[problemId] = {
              problemId,
              title: rawTitle.replace(/_/g, ' '),
              level: 'Programmers',
              solvedAt: new Date().toISOString(),
              pushedToGithub: true,
              githubUrl: `https://github.com/${owner}/${repo}/blob/${branch}/${item.path}`,
            };
          } else {
            discovered[problemId].pushedToGithub = true;
          }
        } else if (mOld) {
          const [, level, problemId, rawTitle] = mOld;
          if (!discovered[problemId]) {
            discovered[problemId] = {
              problemId,
              title: rawTitle.replace(/_/g, ' '),
              level,
              solvedAt: new Date().toISOString(),
              pushedToGithub: true,
              githubUrl: `https://github.com/${owner}/${repo}/blob/${branch}/${item.path}`,
            };
          } else {
            discovered[problemId].pushedToGithub = true;
          }
        }
      }
      payload.solvedRecords = discovered;
    } catch {
      // 빈 저장소이거나 트리 조회 실패 시 무시
    }

    return {
      ok: true,
      message: `GitHub(${owner}/${repo})에서 내 커리큘럼 길과 풀이 기록을 동기화했습니다.`,
      payload,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return { ok: false, message: `클라우드 불러오기 실패: ${msg}` };
  }
}

export async function pushCloudProgressToGithub(
  settings: AppSettings,
  payload: CloudProgressPayload
): Promise<{ ok: boolean; message: string }> {
  if (!settings.githubToken.trim() || !settings.githubRepo.trim()) {
    return { ok: false, message: 'GitHub Token과 저장소 이름이 설정되지 않았습니다.' };
  }

  try {
    const octokit = new Octokit({ auth: settings.githubToken.trim() });
    const { data: user } = await octokit.rest.users.getAuthenticated();
    const owner = settings.githubOwner.trim() || user.login;
    const repo = settings.githubRepo.trim();
    const branch = settings.githubBranch.trim() || 'main';

    await upsertFile(
      octokit,
      owner,
      repo,
      branch,
      PROGRESS_FILE_PATH,
      JSON.stringify(payload, null, 2),
      '[CodeKata Sync] 내 커리큘럼 길 및 풀이 진도 동기화'
    );

    return {
      ok: true,
      message: `GitHub(${owner}/${repo})에 내 커리큘럼 길과 진도를 저장했습니다.`,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return { ok: false, message: `클라우드 저장 실패: ${msg}` };
  }
}
