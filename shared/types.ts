export type ProblemStage = '기본 문제' | '연습 문제' | '테스트 문제';
export type DifficultyLabel = 'Easy' | 'Medium' | 'Hard';

export interface CurriculumProblem {
  id: string;
  title: string;
  level: 'Lv.0' | 'Lv.1' | 'Lv.2' | 'Lv.3' | 'Lv.4';
  difficulty: DifficultyLabel;
  stage: ProblemStage;
  xp: number;
  estMinutes: number;
  category: string;
  url: string;
  hint: string;
}

export interface CurriculumLesson {
  id: string;
  title: string;
  subtitle: string;
  problems: CurriculumProblem[];
}

export interface CurriculumChapter {
  id: string;
  title: string;
  lessons: CurriculumLesson[];
}

export interface CurriculumTrack {
  id: string;
  title: string;
  subtitle: string;
  levelRange: string;
  chapters: CurriculumChapter[];
  problems: CurriculumProblem[];
}

export interface TestCase {
  id: string;
  inputs: string[];       // 각 파라미터의 리터럴 문자열 (예: "[1, 2, 3]", "\"hello\"")
  expectedOutput: string; // 기대 반환값 리터럴 문자열
  isCustom: boolean;
  enabled: boolean;
}

export interface ParsedProblem {
  id: string;
  platform: 'programmers';
  title: string;
  level: string;
  category: string;
  url: string;
  descriptionHtml: string;
  constraints: string[];
  paramNames: string[];
  sampleCases: TestCase[];
  starterCode: string;
}

export interface TestCaseRunResult {
  testCaseId: string;
  passed: boolean;
  actualOutput: string;
  expectedOutput: string;
  stdout: string;
  stderr: string;
  durationMs: number;
  error?: string;
}

export interface RunTestsResponse {
  success: boolean;
  compileError?: string;
  dotnetMissing?: boolean;
  results: TestCaseRunResult[];
}

export interface AppSettings {
  workspaceDir: string;
  githubToken: string;
  githubOwner: string;
  githubRepo: string;
  githubBranch: string;
  autoRunOnSave: boolean;
  autoPushOnPass: boolean;
  theme?: 'dark' | 'light';
}

export interface ProblemNote {
  summary: string;
  approach: string;
  timeComplexity: string;
}

export interface SolvedRecord {
  problemId: string;
  title: string;
  level: string;
  solvedAt: string;
  pushedToGithub: boolean;
  githubUrl?: string;
}

export interface MyPathItem {
  id: string;
  title: string;
  level: string;
  category: string;
  url: string;
  hint: string;
  addedAt: string;
}

export interface CloudProgressPayload {
  version: number;
  updatedAt: string;
  myPath: MyPathItem[];
  solvedRecords: Record<string, SolvedRecord>;
  notes: Record<string, ProblemNote>;
}

export interface SyncCloudResponse {
  success: boolean;
  message: string;
  myPath?: MyPathItem[];
  solvedRecords?: Record<string, SolvedRecord>;
  syncedAt?: string;
}

export interface EnvStatus {
  dotnetAvailable: boolean;
  dotnetVersion: string;
  vscodeAvailable: boolean;
  workspaceDir: string;
}

export interface PushGithubPayload {
  problem: ParsedProblem;
  code: string;
  note: ProblemNote;
}

export interface PushGithubResponse {
  success: boolean;
  message: string;
  commitUrl?: string;
  fileUrl?: string;
}
