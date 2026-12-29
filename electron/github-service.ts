import { Octokit } from '@octokit/rest';
import type {
  AppSettings,
  CloudProgressPayload,
  ParsedProblem,
  ProblemNote,
  PushGithubResponse,
  SolvedRecord,
} from '../shared/types';

function sanitizeSegment(text: string): string {
  return text
    .replace(/[<>:"/\\|?*]/g, '')
    .replace(/\s+/g, '_')
    .slice(0, 60);
}

export function buildPublicPortfolioReadme(problem: ParsedProblem, note: ProblemNote): string {
  const now = new Date().toISOString().slice(0, 10);
  const summarySection = note.summary.trim()
    ? note.summary.trim()
    : '_(문제 핵심 요약을 작성해 주세요. 저작권 보호를 위해 원문 전체 복제 대신 핵심 요구사항만 간략히 기록합니다.)_';

  const approachSection = note.approach.trim()
    ? note.approach.trim()
    : '_(풀이 접근 방식 및 사용한 자료구조/알고리즘을 기록해 주세요.)_';

  const complexityLine = note.timeComplexity.trim()
    ? `- **시간 복잡도**: \`${note.timeComplexity.trim()}\`\n`
    : '';

  return `# [${problem.level}] ${problem.title}

- **플랫폼**: 프로그래머스 (Programmers)
- **문제 번호**: \`${problem.id}\`
- **알고리즘 유형**: ${problem.category || '알고리즘'}
- **풀이 언어**: \`C#\`
- **풀이 일자**: ${now}
${complexityLine}- **원본 문제 링크**: [프로그래머스에서 문제 보기](${problem.url})

---

## 문제 핵심 요약

${summarySection}

---

## 풀이 접근법 & 회고

${approachSection}

---

> 본 저장소는 개인 학습 및 풀이 기록(포트폴리오) 목적의 Public 저장소입니다.  
> 저작권 보호를 위해 문제 원문 지문은 포함하지 않으며, 원본 링크와 직접 작성한 C# 풀이 코드만 게시합니다.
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

    const levelFolder = sanitizeSegment(problem.level || 'Unrated');
    const problemFolder = `${problem.id}_${sanitizeSegment(problem.title)}`;
    const basePath = `programmers/${levelFolder}/${problemFolder}`;

    const readmeContent = buildPublicPortfolioReadme(problem, note);
    const commitMsg = `[Programmers] ${problem.level} ${problem.title} (C#) - 풀이 업로드`;

    await upsertFile(
      octokit,
      owner,
      repo,
      branch,
      `${basePath}/README.md`,
      readmeContent,
      `${commitMsg} (README)`
    );

    const codeRes = await upsertFile(
      octokit,
      owner,
      repo,
      branch,
      `${basePath}/Solution.cs`,
      code,
      commitMsg
    );

    return {
      success: true,
      message: `GitHub에 성공적으로 푸쉬되었습니다! (${basePath})`,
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
        const m = item.path.match(/^programmers\/([^/]+)\/(\d+)_([^/]+)\/Solution\.cs$/);
        if (m) {
          const [, level, problemId, rawTitle] = m;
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
