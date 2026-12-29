import { app } from 'electron';
import fs from 'fs';
import os from 'os';
import path from 'path';
import type {
  AppSettings,
  CloudProgressPayload,
  MyPathItem,
  ProblemNote,
  SolvedRecord,
} from '../shared/types';

function getDataDir(): string {
  const dir = path.join(app.getPath('userData'), 'codekata-sync-data');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return dir;
}

function readJson<T>(filename: string, fallback: T): T {
  const filePath = path.join(getDataDir(), filename);
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(filename: string, data: T): void {
  const filePath = path.join(getDataDir(), filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

export function getDefaultSettings(): AppSettings {
  return {
    workspaceDir: path.join(os.homedir(), 'CodeKata-Workspace'),
    githubToken: '',
    githubOwner: '',
    githubRepo: 'codekata-csharp',
    githubBranch: 'main',
    autoRunOnSave: true,
    autoPushOnPass: false,
    theme: 'dark',
  };
}

export function loadSettings(): AppSettings {
  const defaults = getDefaultSettings();
  const saved = readJson<Partial<AppSettings>>('settings.json', {});
  return { ...defaults, ...saved };
}

export function saveSettings(partial: Partial<AppSettings>): AppSettings {
  const current = loadSettings();
  const next = { ...current, ...partial };
  writeJson('settings.json', next);
  return next;
}

export function loadSolvedRecords(): Record<string, SolvedRecord> {
  return readJson<Record<string, SolvedRecord>>('solved.json', {});
}

export function saveSolvedRecord(record: SolvedRecord): Record<string, SolvedRecord> {
  const all = loadSolvedRecords();
  all[record.problemId] = record;
  writeJson('solved.json', all);
  return all;
}

export function loadProblemNote(problemId: string): ProblemNote {
  const all = readJson<Record<string, ProblemNote>>('notes.json', {});
  return (
    all[problemId] ?? {
      summary: '',
      approach: '',
      timeComplexity: '',
    }
  );
}

export function saveProblemNote(problemId: string, note: ProblemNote): void {
  const all = readJson<Record<string, ProblemNote>>('notes.json', {});
  all[problemId] = note;
  writeJson('notes.json', all);
}

export function loadAllNotes(): Record<string, ProblemNote> {
  return readJson<Record<string, ProblemNote>>('notes.json', {});
}

export function loadMyPath(): MyPathItem[] {
  return readJson<MyPathItem[]>('my-path.json', []);
}

export function saveMyPath(items: MyPathItem[]): MyPathItem[] {
  writeJson('my-path.json', items);
  return items;
}

export function buildLocalCloudPayload(): CloudProgressPayload {
  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    myPath: loadMyPath(),
    solvedRecords: loadSolvedRecords(),
    notes: loadAllNotes(),
  };
}

export function mergeCloudProgress(remote: CloudProgressPayload): {
  myPath: MyPathItem[];
  solvedRecords: Record<string, SolvedRecord>;
  notes: Record<string, ProblemNote>;
} {
  // 1) 내 커리큘럼 길 병합 (원격 순서를 기준으로 로컬에만 있는 항목 추가)
  const localPath = loadMyPath();
  const remotePath = Array.isArray(remote.myPath) ? remote.myPath : [];
  const mergedPathMap = new Map<string, MyPathItem>();
  for (const item of remotePath) mergedPathMap.set(item.id, item);
  for (const item of localPath) {
    if (!mergedPathMap.has(item.id)) mergedPathMap.set(item.id, item);
  }
  const myPath = Array.from(mergedPathMap.values());
  saveMyPath(myPath);

  // 2) 완료 기록 병합 (최신 기록 및 pushedToGithub=true 보존)
  const localSolved = loadSolvedRecords();
  const remoteSolved = remote.solvedRecords || {};
  const solvedRecords: Record<string, SolvedRecord> = { ...remoteSolved };
  for (const [id, rec] of Object.entries(localSolved)) {
    const existing = solvedRecords[id];
    if (!existing) {
      solvedRecords[id] = rec;
    } else {
      const newer = rec.solvedAt > existing.solvedAt ? rec : existing;
      solvedRecords[id] = {
        ...newer,
        pushedToGithub: Boolean(rec.pushedToGithub || existing.pushedToGithub),
        githubUrl: rec.githubUrl || existing.githubUrl,
      };
    }
  }
  writeJson('solved.json', solvedRecords);

  // 3) 풀이 회고 노트 병합 (비어있지 않은 내용 우선)
  const localNotes = loadAllNotes();
  const remoteNotes = remote.notes || {};
  const notes: Record<string, ProblemNote> = { ...remoteNotes };
  for (const [id, n] of Object.entries(localNotes)) {
    const r = notes[id];
    if (!r) {
      notes[id] = n;
    } else {
      notes[id] = {
        summary: n.summary.trim() ? n.summary : r.summary,
        approach: n.approach.trim() ? n.approach : r.approach,
        timeComplexity: n.timeComplexity.trim() ? n.timeComplexity : r.timeComplexity,
      };
    }
  }
  writeJson('notes.json', notes);

  return { myPath, solvedRecords, notes };
}
