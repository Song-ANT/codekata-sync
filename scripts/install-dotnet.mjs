import fs from 'fs';
import os from 'os';
import path from 'path';
import { execFileSync } from 'child_process';

const URL = 'https://builds.dotnet.microsoft.com/dotnet/Sdk/8.0.428/dotnet-sdk-8.0.428-win-x64.zip';
const ZIP_PATH = path.join(os.tmpdir(), 'dotnet-sdk-8-win-x64.zip');
const DEST_DIR = path.join(os.homedir(), '.dotnet');
const CHUNK_SIZE = 4 * 1024 * 1024; // 4MB 청크
const CONCURRENCY = 4;

async function fetchRangeWithRetry(url, start, end, retries = 6) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { Range: `bytes=${start}-${end}` },
        signal: AbortSignal.timeout(45000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (err) {
      if (attempt === retries) throw err;
      await new Promise((r) => setTimeout(r, attempt * 1500));
    }
  }
}

async function main() {
  console.log('[1/3] .NET 8 SDK 정보 확인 중...');
  const probe = await fetch(URL, { headers: { Range: 'bytes=0-0' } });
  const cr = probe.headers.get('content-range') || '';
  const total = Number(cr.split('/')[1]);
  if (!total) throw new Error(`파일 크기를 확인할 수 없습니다: ${cr}`);

  const totalMB = (total / 1024 / 1024).toFixed(1);
  console.log(`[1/3] 다운로드 시작 (전체 ${totalMB} MB, 4병렬 · 4MB 청크 자동재시도)`);

  const fd = fs.openSync(ZIP_PATH, 'w');
  fs.ftruncateSync(fd, total);

  const chunks = [];
  for (let start = 0; start < total; start += CHUNK_SIZE) {
    chunks.push({ start, end: Math.min(start + CHUNK_SIZE - 1, total - 1) });
  }

  let nextIdx = 0;
  let received = 0;
  const startTime = Date.now();

  const logProgress = () => {
    const elapsed = Math.max((Date.now() - startTime) / 1000, 0.1);
    const mb = (received / 1024 / 1024).toFixed(1);
    const pct = ((received / total) * 100).toFixed(1);
    const speed = (received / 1024 / 1024 / elapsed).toFixed(2);
    console.log(`진행률: ${mb} / ${totalMB} MB (${pct}%) | 평균 속도: ${speed} MB/s`);
  };

  async function worker() {
    while (nextIdx < chunks.length) {
      const idx = nextIdx++;
      const { start, end } = chunks[idx];
      const buf = await fetchRangeWithRetry(URL, start, end);
      fs.writeSync(fd, buf, 0, buf.length, start);
      received += buf.length;
      logProgress();
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  fs.closeSync(fd);

  console.log(`[2/3] 압축 해제 중 -> ${DEST_DIR}`);
  fs.mkdirSync(DEST_DIR, { recursive: true });
  execFileSync('tar.exe', ['-xf', ZIP_PATH, '-C', DEST_DIR], { stdio: 'inherit' });
  fs.unlinkSync(ZIP_PATH);

  const ver = execFileSync(path.join(DEST_DIR, 'dotnet.exe'), ['--version']).toString().trim();
  console.log(`[3/3] 설치 완료! .NET SDK v${ver}`);
}

main().catch((err) => {
  console.error('설치 오류:', err);
  process.exit(1);
});
