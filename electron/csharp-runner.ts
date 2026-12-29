import { execFile, spawn } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { shell } from 'electron';
import type { ParsedProblem, RunTestsResponse, TestCase, TestCaseRunResult } from '../shared/types';

function execFileAsync(
  command: string,
  args: string[],
  options?: { cwd?: string; timeout?: number }
): Promise<{ stdout: string; stderr: string; exitCode: number }> {
  return new Promise((resolve) => {
    execFile(
      command,
      args,
      {
        cwd: options?.cwd,
        timeout: options?.timeout ?? 15000,
        windowsHide: true,
        maxBuffer: 10 * 1024 * 1024,
      },
      (error, stdout, stderr) => {
        const exitCode = error && typeof error.code === 'number' ? error.code : error ? 1 : 0;
        resolve({
          stdout: stdout?.toString() ?? '',
          stderr: stderr?.toString() ?? (error ? error.message : ''),
          exitCode,
        });
      }
    );
  });
}

export function getDotnetExecutable(): string {
  const candidates = [
    path.join(os.homedir(), '.dotnet', 'dotnet.exe'),
    'C:\\Program Files\\dotnet\\dotnet.exe',
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) {
      return p;
    }
  }
  return 'dotnet';
}

export async function checkDotnetEnvironment(): Promise<{
  available: boolean;
  version: string;
  targetFramework: string;
}> {
  const dotnetExe = getDotnetExecutable();
  const res = await execFileAsync(dotnetExe, ['--version'], { timeout: 5000 });
  if (res.exitCode !== 0 || !res.stdout.trim()) {
    return { available: false, version: '', targetFramework: 'net8.0' };
  }
  const version = res.stdout.trim();
  const major = parseInt(version.split('.')[0], 10);
  const tfm = Number.isFinite(major) && major >= 6 ? `net${major}.0` : 'net8.0';
  return { available: true, version, targetFramework: tfm };
}

export async function installDotnetSdk(): Promise<{ ok: boolean; message: string }> {
  const installDir = path.join(os.homedir(), '.dotnet');
  const scriptPath = path.join(os.tmpdir(), 'dotnet-install.ps1');
  const psCommand = `
    $ErrorActionPreference = 'Stop';
    $ProgressPreference = 'SilentlyContinue';
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12;
    curl.exe -fsSL 'https://dot.net/v1/dotnet-install.ps1' -o '${scriptPath.replace(/'/g, "''")}';
    & '${scriptPath.replace(/'/g, "''")}' -Channel 8.0 -InstallDir '${installDir.replace(/'/g, "''")}';
  `;

  const res = await execFileAsync(
    'powershell.exe',
    ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', psCommand],
    { timeout: 300000 }
  );

  const check = await checkDotnetEnvironment();
  if (check.available) {
    return {
      ok: true,
      message: `.NET SDK v${check.version} 설치가 완료되었습니다!`,
    };
  }
  return {
    ok: false,
    message:
      res.stderr || res.stdout || '자동 설치에 실패했습니다. 공식 사이트에서 .NET 8 SDK를 직접 설치해 주세요.',
  };
}

export async function checkVsCodeAvailable(): Promise<boolean> {
  const res = await execFileAsync('where.exe', ['code'], { timeout: 4000 });
  return res.exitCode === 0 && res.stdout.trim().length > 0;
}

function sanitizeFolderName(name: string): string {
  return name
    .replace(/[<>:"/\\|?*]/g, '')
    .replace(/\s+/g, '_')
    .slice(0, 50);
}

export function getProblemDir(workspaceDir: string, problem: ParsedProblem): string {
  const levelDir = sanitizeFolderName(problem.level || 'Unrated');
  const folder = `${problem.id}-${sanitizeFolderName(problem.title || 'problem')}`;
  return path.join(workspaceDir, 'programmers', levelDir, folder);
}

function buildCsproj(targetFramework: string): string {
  return `<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>${targetFramework}</TargetFramework>
    <ImplicitUsings>disable</ImplicitUsings>
    <Nullable>disable</Nullable>
  </PropertyGroup>
</Project>
`;
}

// Reflection 기반 범용 C# 프로그래머스 테스트 하네스
function buildHarnessProgramCs(): string {
  return `using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Text;
using System.Text.Json;

namespace KataHarness
{
    public class TestCaseDto
    {
        public string id { get; set; }
        public List<string> inputs { get; set; }
        public string expectedOutput { get; set; }
        public bool enabled { get; set; }
    }

    public class RunResultDto
    {
        public string testCaseId { get; set; }
        public bool passed { get; set; }
        public string actualOutput { get; set; }
        public string expectedOutput { get; set; }
        public string stdout { get; set; }
        public string stderr { get; set; }
        public long durationMs { get; set; }
        public string error { get; set; }
    }

    class Program
    {
        static void Main(string[] args)
        {
            Console.OutputEncoding = Encoding.UTF8;
            var testCasesPath = Path.Combine(AppContext.BaseDirectory, "..", "..", "..", "testcases.json");
            if (!File.Exists(testCasesPath))
            {
                testCasesPath = Path.Combine(Directory.GetCurrentDirectory(), "testcases.json");
            }

            var jsonText = File.ReadAllText(testCasesPath, Encoding.UTF8);
            var cases = JsonSerializer.Deserialize<List<TestCaseDto>>(jsonText) ?? new List<TestCaseDto>();

            var solutionType = AppDomain.CurrentDomain.GetAssemblies()
                .SelectMany(a => {
                    try { return a.GetTypes(); } catch { return Array.Empty<Type>(); }
                })
                .FirstOrDefault(t => t.Name == "Solution" && t.GetMethod("solution") != null);

            if (solutionType == null)
            {
                Console.Error.WriteLine("Solution 클래스 또는 public solution(...) 메서드를 찾을 수 없습니다.");
                Environment.Exit(2);
                return;
            }

            var method = solutionType.GetMethod("solution");
            var parameters = method.GetParameters();
            var results = new List<RunResultDto>();
            var originalOut = Console.Out;

            foreach (var tc in cases.Where(c => c.enabled))
            {
                var sw = new Stopwatch();
                var capturedOut = new StringWriter();
                var res = new RunResultDto
                {
                    testCaseId = tc.id,
                    expectedOutput = tc.expectedOutput ?? ""
                };

                try
                {
                    var convertedArgs = new object[parameters.Length];
                    for (int i = 0; i < parameters.Length; i++)
                    {
                        var raw = (tc.inputs != null && i < tc.inputs.Count) ? tc.inputs[i] : "";
                        convertedArgs[i] = ConvertInput(raw, parameters[i].ParameterType);
                    }

                    var instance = Activator.CreateInstance(solutionType);
                    Console.SetOut(capturedOut);
                    sw.Start();
                    var returnVal = method.Invoke(instance, convertedArgs);
                    sw.Stop();
                    Console.SetOut(originalOut);

                    res.durationMs = sw.ElapsedMilliseconds;
                    res.stdout = capturedOut.ToString();
                    res.actualOutput = FormatValue(returnVal);

                    var normActual = NormalizeLiteral(res.actualOutput);
                    var normExpected = NormalizeLiteral(res.expectedOutput);
                    res.passed = string.Equals(normActual, normExpected, StringComparison.Ordinal);
                }
                catch (TargetInvocationException tie)
                {
                    sw.Stop();
                    Console.SetOut(originalOut);
                    res.durationMs = sw.ElapsedMilliseconds;
                    res.stdout = capturedOut.ToString();
                    res.passed = false;
                    res.error = tie.InnerException != null ? tie.InnerException.Message : tie.Message;
                    res.actualOutput = "(Runtime Error)";
                }
                catch (Exception ex)
                {
                    sw.Stop();
                    Console.SetOut(originalOut);
                    res.durationMs = sw.ElapsedMilliseconds;
                    res.stdout = capturedOut.ToString();
                    res.passed = false;
                    res.error = ex.Message;
                    res.actualOutput = "(Input/Run Error)";
                }

                results.Add(res);
            }

            Console.SetOut(originalOut);
            Console.WriteLine("__KATA_RESULT_START__");
            Console.WriteLine(JsonSerializer.Serialize(results));
            Console.WriteLine("__KATA_RESULT_END__");
        }

        static object ConvertInput(string raw, Type targetType)
        {
            var trimmed = (raw ?? "").Trim();

            if (targetType == typeof(string))
            {
                if (trimmed.StartsWith("\\"") && trimmed.EndsWith("\\""))
                    return JsonSerializer.Deserialize<string>(trimmed);
                if (trimmed.StartsWith("'") && trimmed.EndsWith("'") && trimmed.Length >= 2)
                    return trimmed.Substring(1, trimmed.Length - 2);
                return trimmed;
            }
            if (targetType == typeof(int)) return int.Parse(trimmed);
            if (targetType == typeof(long)) return long.Parse(trimmed);
            if (targetType == typeof(double)) return double.Parse(trimmed);
            if (targetType == typeof(float)) return float.Parse(trimmed);
            if (targetType == typeof(bool)) return bool.Parse(trimmed.ToLowerInvariant());
            if (targetType == typeof(char))
            {
                var unq = trimmed.Trim('"', '\\'');
                return unq.Length > 0 ? unq[0] : '\\0';
            }

            // 2차원 직사각형 배열 int[,], string[,] 등
            if (targetType.IsArray && targetType.GetArrayRank() == 2)
            {
                var elemType = targetType.GetElementType();
                using var doc = JsonDocument.Parse(trimmed);
                var rows = doc.RootElement.GetArrayLength();
                var cols = rows > 0 ? doc.RootElement[0].GetArrayLength() : 0;
                var arr = Array.CreateInstance(elemType, rows, cols);
                for (int r = 0; r < rows; r++)
                {
                    for (int c = 0; c < cols; c++)
                    {
                        var val = JsonSerializer.Deserialize(doc.RootElement[r][c].GetRawText(), elemType);
                        arr.SetValue(val, r, c);
                    }
                }
                return arr;
            }

            // 1차원 배열, jagged 배열 등
            return JsonSerializer.Deserialize(trimmed, targetType);
        }

        static string FormatValue(object val)
        {
            if (val == null) return "null";
            var t = val.GetType();
            if (t == typeof(bool)) return ((bool)val) ? "true" : "false";
            if (t == typeof(string)) return JsonSerializer.Serialize((string)val);
            if (t.IsArray && t.GetArrayRank() == 2)
            {
                var arr = (Array)val;
                int rows = arr.GetLength(0);
                int cols = arr.GetLength(1);
                var outer = new List<object>();
                for (int r = 0; r < rows; r++)
                {
                    var row = new List<object>();
                    for (int c = 0; c < cols; c++) row.Add(arr.GetValue(r, c));
                    outer.Add(row);
                }
                return JsonSerializer.Serialize(outer);
            }
            return JsonSerializer.Serialize(val);
        }

        static string NormalizeLiteral(string s)
        {
            if (string.IsNullOrWhiteSpace(s)) return "";
            var trimmed = s.Trim();
            try
            {
                using var doc = JsonDocument.Parse(trimmed);
                return JsonSerializer.Serialize(doc.RootElement);
            }
            catch
            {
                // 따옴표 없는 문자열 비교 허용
                return trimmed.Trim('"');
            }
        }
    }
}
`;
}

export async function prepareProblemWorkspace(
  workspaceDir: string,
  problem: ParsedProblem
): Promise<{
  problemDir: string;
  solutionPath: string;
  code: string;
  testCases: TestCase[];
}> {
  const problemDir = getProblemDir(workspaceDir, problem);
  if (!fs.existsSync(problemDir)) {
    fs.mkdirSync(problemDir, { recursive: true });
  }

  const dotnetInfo = await checkDotnetEnvironment();
  const csprojPath = path.join(problemDir, 'KataRunner.csproj');
  const programPath = path.join(problemDir, 'Program.cs');
  const solutionPath = path.join(problemDir, 'Solution.cs');
  const testCasesPath = path.join(problemDir, 'testcases.json');

  fs.writeFileSync(csprojPath, buildCsproj(dotnetInfo.targetFramework), 'utf-8');
  fs.writeFileSync(programPath, buildHarnessProgramCs(), 'utf-8');

  let code = problem.starterCode;
  const isBrokenNonCSharp = (txt: string) =>
    /#include\s*</.test(txt) || /^\s*def\s+solution\s*\(/.test(txt);

  if (fs.existsSync(solutionPath)) {
    const existing = fs.readFileSync(solutionPath, 'utf-8');
    // 이전에 C/Python 코드가 잘못 저장되어 있었고, 새 starterCode가 정상 C#이면 자동 교체
    if (isBrokenNonCSharp(existing) && code.trim() && !isBrokenNonCSharp(code)) {
      fs.writeFileSync(solutionPath, code, 'utf-8');
    } else {
      code = existing;
    }
  } else {
    const fallbackCode =
      (code.trim() && !isBrokenNonCSharp(code) ? code : '') ||
      `using System;\n\npublic class Solution {\n    public int solution(int num1, int num2) {\n        int answer = 0;\n        return answer;\n    }\n}\n`;
    code = fallbackCode;
    fs.writeFileSync(solutionPath, code, 'utf-8');
  }

  let testCases = problem.sampleCases;
  if (fs.existsSync(testCasesPath)) {
    try {
      const saved = JSON.parse(fs.readFileSync(testCasesPath, 'utf-8')) as TestCase[];
      if (Array.isArray(saved) && saved.length > 0) {
        // 기존 커스텀 케이스 보존 + 새 샘플 케이스 없으면 유지
        testCases = saved;
      }
    } catch {
      // fallback to parsed sampleCases
    }
  }
  fs.writeFileSync(testCasesPath, JSON.stringify(testCases, null, 2), 'utf-8');

  return { problemDir, solutionPath, code, testCases };
}

export function saveSolutionCode(solutionPath: string, code: string): void {
  fs.writeFileSync(solutionPath, code, 'utf-8');
}

export function saveTestCases(problemDir: string, testCases: TestCase[]): void {
  const testCasesPath = path.join(problemDir, 'testcases.json');
  fs.writeFileSync(testCasesPath, JSON.stringify(testCases, null, 2), 'utf-8');
}

export async function openInVsCode(problemDir: string, solutionPath: string): Promise<{ ok: boolean; message: string }> {
  const hasCodeCli = await checkVsCodeAvailable();
  if (hasCodeCli) {
    return new Promise((resolve) => {
      const child = spawn('cmd.exe', ['/c', 'code', problemDir, solutionPath], {
        detached: true,
        stdio: 'ignore',
        windowsHide: true,
      });
      child.unref();
      resolve({ ok: true, message: 'VS Code에서 문제 폴더와 Solution.cs를 열었습니다.' });
    });
  }

  try {
    const uri = `vscode://file/${solutionPath.replace(/\\/g, '/')}`;
    await shell.openExternal(uri);
    return { ok: true, message: 'vscode:// 프로토콜로 Solution.cs를 열었습니다.' };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return { ok: false, message: `VS Code 실행 실패: ${msg}` };
  }
}

export async function runCSharpTests(
  problemDir: string,
  testCases: TestCase[]
): Promise<RunTestsResponse> {
  const dotnetInfo = await checkDotnetEnvironment();
  if (!dotnetInfo.available) {
    return {
      success: false,
      dotnetMissing: true,
      compileError:
        '.NET SDK(dotnet)가 PC에 설치되어 있지 않습니다.\nhttps://dotnet.microsoft.com/download 에서 .NET 8 SDK를 설치한 뒤 앱을 다시 시작해 주세요.',
      results: [],
    };
  }

  saveTestCases(problemDir, testCases);
  const dotnetExe = getDotnetExecutable();

  // 1) 빌드 (컴파일 에러 명확히 분리)
  const buildRes = await execFileAsync(dotnetExe, ['build', '--nologo', '-v', 'q'], {
    cwd: problemDir,
    timeout: 30000,
  });

  if (buildRes.exitCode !== 0) {
    return {
      success: false,
      compileError: (buildRes.stdout + '\n' + buildRes.stderr).trim(),
      results: [],
    };
  }

  // 2) 실행 (--no-build로 빠르게 실행, 8초 타임아웃)
  const runRes = await execFileAsync(dotnetExe, ['run', '--no-build', '--nologo'], {
    cwd: problemDir,
    timeout: 8000,
  });

  const out = runRes.stdout;
  const startMarker = '__KATA_RESULT_START__';
  const endMarker = '__KATA_RESULT_END__';
  const startIdx = out.indexOf(startMarker);
  const endIdx = out.indexOf(endMarker);

  if (startIdx === -1 || endIdx === -1) {
    return {
      success: false,
      compileError: (runRes.stderr || runRes.stdout || '테스트 실행 중 타임아웃 또는 오류가 발생했습니다.').trim(),
      results: [],
    };
  }

  const jsonPayload = out.slice(startIdx + startMarker.length, endIdx).trim();
  try {
    const parsed = JSON.parse(jsonPayload) as TestCaseRunResult[];
    return {
      success: true,
      results: parsed,
    };
  } catch (err: unknown) {
    return {
      success: false,
      compileError: `결과 파싱 오류: ${err instanceof Error ? err.message : String(err)}`,
      results: [],
    };
  }
}
