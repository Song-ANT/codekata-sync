import { app, BrowserWindow, dialog, ipcMain, shell } from 'electron';
import chokidar, { type FSWatcher } from 'chokidar';
import fs from 'fs';
import path from 'path';
import type {
  AppSettings,
  MyPathItem,
  ParsedProblem,
  ProblemNote,
  PushGithubPayload,
  SolvedRecord,
  TestCase,
} from '../shared/types';
import {
  checkDotnetEnvironment,
  checkVsCodeAvailable,
  installDotnetSdk,
  openInVsCode,
  prepareProblemWorkspace,
  runCSharpTests,
  saveSolutionCode,
  saveTestCases,
} from './csharp-runner';
import {
  detectGhCliAuth,
  pullCloudProgressFromGithub,
  pushCloudProgressToGithub,
  pushSolutionToGithub,
  testGithubConnection,
} from './github-service';
import {
  buildLocalCloudPayload,
  loadMyPath,
  loadProblemNote,
  loadSettings,
  loadSolvedRecords,
  mergeCloudProgress,
  saveMyPath,
  saveProblemNote,
  saveSettings,
  saveSolvedRecord,
} from './store';

let mainWindow: BrowserWindow | null = null;
let activeWatcher: FSWatcher | null = null;
let watchedFilePath: string | null = null;
let lastSelfSavedCode: string | null = null;
let lastSelfSaveTime = 0;

function createWindow() {
  const preloadPath = path.join(__dirname, 'preload.js');

  mainWindow = new BrowserWindow({
    width: 1460,
    height: 920,
    minWidth: 1120,
    minHeight: 720,
    backgroundColor: '#0d1117',
    title: 'CodeKata Sync — C# 프로그래머스 코드카타',
    webPreferences: {
      preload: preloadPath,
      contextIsolation: true,
      nodeIntegration: false,
      webviewTag: true,
    },
  });

  mainWindow.setMenuBarVisibility(false);

  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
    if (activeWatcher) {
      activeWatcher.close();
      activeWatcher = null;
    }
  });
}

app.whenReady().then(() => {
  registerIpcHandlers();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (activeWatcher) {
    activeWatcher.close();
    activeWatcher = null;
  }
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

function registerIpcHandlers() {
  ipcMain.handle('app:getWebviewPreloadPath', () => {
    return `file://${path.join(__dirname, 'webview-preload.js').replace(/\\/g, '/')}`;
  });

  ipcMain.handle('env:check', async () => {
    const [dotnet, vscode] = await Promise.all([
      checkDotnetEnvironment(),
      checkVsCodeAvailable(),
    ]);
    const settings = loadSettings();
    return {
      dotnetAvailable: dotnet.available,
      dotnetVersion: dotnet.version,
      vscodeAvailable: vscode,
      workspaceDir: settings.workspaceDir,
    };
  });

  ipcMain.handle('env:installDotnet', async () => {
    return installDotnetSdk();
  });

  ipcMain.handle('settings:get', () => loadSettings());
  ipcMain.handle('settings:save', (_evt, partial: Partial<AppSettings>) => saveSettings(partial));

  ipcMain.handle('dialog:selectFolder', async () => {
    if (!mainWindow) return null;
    const res = await dialog.showOpenDialog(mainWindow, {
      properties: ['openDirectory', 'createDirectory'],
    });
    return res.canceled ? null : res.filePaths[0];
  });

  ipcMain.handle('shell:openExternal', async (_evt, url: string) => {
    await shell.openExternal(url);
  });

  ipcMain.handle('solved:getAll', () => loadSolvedRecords());
  ipcMain.handle('solved:mark', async (_evt, record: SolvedRecord) => {
    const updated = saveSolvedRecord(record);
    const settings = loadSettings();
    if (settings.githubToken.trim() && settings.githubRepo.trim()) {
      pushCloudProgressToGithub(settings, buildLocalCloudPayload()).catch(() => {});
    }
    return updated;
  });

  ipcMain.handle('mypath:get', () => loadMyPath());
  ipcMain.handle('mypath:save', async (_evt, items: MyPathItem[]) => {
    const saved = saveMyPath(items);
    const settings = loadSettings();
    if (settings.githubToken.trim() && settings.githubRepo.trim()) {
      pushCloudProgressToGithub(settings, buildLocalCloudPayload()).catch(() => {});
    }
    return saved;
  });

  ipcMain.handle('cloud:sync', async () => {
    const settings = loadSettings();
    const pulled = await pullCloudProgressFromGithub(settings);
    if (!pulled.ok || !pulled.payload) {
      return { success: false, message: pulled.message };
    }
    const merged = mergeCloudProgress(pulled.payload);
    const nextPayload = buildLocalCloudPayload();
    const pushed = await pushCloudProgressToGithub(settings, nextPayload);
    return {
      success: pushed.ok,
      message: pushed.ok
        ? 'GitHub 클라우드와 내 커리큘럼 길·풀이 기록을 양방향 동기화했습니다!'
        : pushed.message,
      myPath: merged.myPath,
      solvedRecords: merged.solvedRecords,
      syncedAt: new Date().toISOString(),
    };
  });

  ipcMain.handle('note:get', (_evt, problemId: string) => loadProblemNote(problemId));
  ipcMain.handle('note:save', (_evt, problemId: string, note: ProblemNote) => {
    saveProblemNote(problemId, note);
    return true;
  });

  ipcMain.handle('workspace:prepare', async (_evt, problem: ParsedProblem) => {
    const settings = loadSettings();
    return prepareProblemWorkspace(settings.workspaceDir, problem);
  });

  ipcMain.handle('workspace:saveCode', (_evt, solutionPath: string, code: string) => {
    lastSelfSavedCode = code;
    lastSelfSaveTime = Date.now();
    saveSolutionCode(solutionPath, code);
    return true;
  });

  ipcMain.handle('workspace:saveTestCases', (_evt, problemDir: string, testCases: TestCase[]) => {
    saveTestCases(problemDir, testCases);
    return true;
  });

  ipcMain.handle('workspace:openVsCode', async (_evt, problemDir: string, solutionPath: string) => {
    return openInVsCode(problemDir, solutionPath);
  });

  ipcMain.handle('workspace:openFolder', async (_evt, problemDir: string) => {
    await shell.openPath(problemDir);
  });

  ipcMain.handle('workspace:watchFile', async (_evt, solutionPath: string) => {
    if (activeWatcher) {
      await activeWatcher.close();
      activeWatcher = null;
    }
    watchedFilePath = solutionPath;
    activeWatcher = chokidar.watch(solutionPath, {
      ignoreInitial: true,
      awaitWriteFinish: { stabilityThreshold: 200, pollInterval: 50 },
    });

    activeWatcher.on('change', () => {
      if (!mainWindow || !watchedFilePath) return;
      try {
        const updatedCode = fs.readFileSync(watchedFilePath, 'utf-8');
        // 앱 내부 에디터에서 방금 저장한 내용과 동일하면 외부 변경으로 오인하지 않음
        if (updatedCode === lastSelfSavedCode && Date.now() - lastSelfSaveTime < 3000) {
          return;
        }
        lastSelfSavedCode = updatedCode;
        mainWindow.webContents.send('workspace:fileChanged', {
          solutionPath: watchedFilePath,
          code: updatedCode,
        });
      } catch {
        // ignore transient read error
      }
    });
    return true;
  });

  ipcMain.handle('runner:runCSharp', async (_evt, problemDir: string, testCases: TestCase[]) => {
    return runCSharpTests(problemDir, testCases);
  });

  ipcMain.handle('github:detectGh', async () => {
    return detectGhCliAuth();
  });

  ipcMain.handle('github:test', async (_evt, settings: AppSettings) => {
    return testGithubConnection(settings);
  });

  ipcMain.handle('github:push', async (_evt, payload: PushGithubPayload) => {
    const settings = loadSettings();
    return pushSolutionToGithub(settings, payload.problem, payload.code, payload.note);
  });
}
