import { contextBridge, ipcRenderer } from 'electron';
import type {
  AppSettings,
  EnvStatus,
  MyPathItem,
  ParsedProblem,
  ProblemNote,
  PushGithubPayload,
  PushGithubResponse,
  RunTestsResponse,
  SolvedRecord,
  SyncCloudResponse,
  TestCase,
} from '../shared/types';

export interface CodeKataApi {
  getWebviewPreloadPath: () => Promise<string>;
  checkEnv: () => Promise<EnvStatus>;
  installDotnet: () => Promise<{ ok: boolean; message: string }>;
  getSettings: () => Promise<AppSettings>;
  saveSettings: (partial: Partial<AppSettings>) => Promise<AppSettings>;
  selectFolder: () => Promise<string | null>;
  openExternal: (url: string) => Promise<void>;
  getSolvedRecords: () => Promise<Record<string, SolvedRecord>>;
  markSolved: (record: SolvedRecord) => Promise<Record<string, SolvedRecord>>;
  getMyPath: () => Promise<MyPathItem[]>;
  saveMyPath: (items: MyPathItem[]) => Promise<MyPathItem[]>;
  syncCloud: () => Promise<SyncCloudResponse>;
  getProblemNote: (problemId: string) => Promise<ProblemNote>;
  saveProblemNote: (problemId: string, note: ProblemNote) => Promise<boolean>;
  prepareWorkspace: (problem: ParsedProblem) => Promise<{
    problemDir: string;
    solutionPath: string;
    code: string;
    testCases: TestCase[];
  }>;
  saveCode: (solutionPath: string, code: string) => Promise<boolean>;
  saveTestCases: (problemDir: string, testCases: TestCase[]) => Promise<boolean>;
  openInVsCode: (problemDir: string, solutionPath: string) => Promise<{ ok: boolean; message: string }>;
  openFolder: (problemDir: string) => Promise<void>;
  watchFile: (solutionPath: string) => Promise<boolean>;
  onFileChanged: (callback: (payload: { solutionPath: string; code: string }) => void) => () => void;
  runCSharpTests: (problemDir: string, testCases: TestCase[]) => Promise<RunTestsResponse>;
  detectGhAuth: () => Promise<{ ok: boolean; token?: string; login?: string; message: string }>;
  testGithub: (settings: AppSettings) => Promise<{
    ok: boolean;
    login?: string;
    repoFullName?: string;
    isPrivate?: boolean;
    message: string;
  }>;
  pushGithub: (payload: PushGithubPayload) => Promise<PushGithubResponse>;
}

const api: CodeKataApi = {
  getWebviewPreloadPath: () => ipcRenderer.invoke('app:getWebviewPreloadPath'),
  checkEnv: () => ipcRenderer.invoke('env:check'),
  installDotnet: () => ipcRenderer.invoke('env:installDotnet'),
  getSettings: () => ipcRenderer.invoke('settings:get'),
  saveSettings: (partial) => ipcRenderer.invoke('settings:save', partial),
  selectFolder: () => ipcRenderer.invoke('dialog:selectFolder'),
  openExternal: (url) => ipcRenderer.invoke('shell:openExternal', url),
  getSolvedRecords: () => ipcRenderer.invoke('solved:getAll'),
  markSolved: (record) => ipcRenderer.invoke('solved:mark', record),
  getMyPath: () => ipcRenderer.invoke('mypath:get'),
  saveMyPath: (items) => ipcRenderer.invoke('mypath:save', items),
  syncCloud: () => ipcRenderer.invoke('cloud:sync'),
  getProblemNote: (problemId) => ipcRenderer.invoke('note:get', problemId),
  saveProblemNote: (problemId, note) => ipcRenderer.invoke('note:save', problemId, note),
  prepareWorkspace: (problem) => ipcRenderer.invoke('workspace:prepare', problem),
  saveCode: (solutionPath, code) => ipcRenderer.invoke('workspace:saveCode', solutionPath, code),
  saveTestCases: (problemDir, testCases) => ipcRenderer.invoke('workspace:saveTestCases', problemDir, testCases),
  openInVsCode: (problemDir, solutionPath) => ipcRenderer.invoke('workspace:openVsCode', problemDir, solutionPath),
  openFolder: (problemDir) => ipcRenderer.invoke('workspace:openFolder', problemDir),
  watchFile: (solutionPath) => ipcRenderer.invoke('workspace:watchFile', solutionPath),
  onFileChanged: (callback) => {
    const listener = (_evt: Electron.IpcRendererEvent, payload: { solutionPath: string; code: string }) => {
      callback(payload);
    };
    ipcRenderer.on('workspace:fileChanged', listener);
    return () => ipcRenderer.removeListener('workspace:fileChanged', listener);
  },
  runCSharpTests: (problemDir, testCases) => ipcRenderer.invoke('runner:runCSharp', problemDir, testCases),
  detectGhAuth: () => ipcRenderer.invoke('github:detectGh'),
  testGithub: (settings) => ipcRenderer.invoke('github:test', settings),
  pushGithub: (payload) => ipcRenderer.invoke('github:push', payload),
};

contextBridge.exposeInMainWorld('codekata', api);
