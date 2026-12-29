import * as esbuild from 'esbuild';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const sharedOptions = {
  bundle: true,
  platform: 'node',
  target: 'node20',
  external: ['electron'],
  sourcemap: true,
  logLevel: 'info',
};

await esbuild.build({
  ...sharedOptions,
  entryPoints: [path.join(rootDir, 'electron/main.ts')],
  outfile: path.join(rootDir, 'dist-electron/main.js'),
  format: 'cjs',
});

await esbuild.build({
  ...sharedOptions,
  entryPoints: [path.join(rootDir, 'electron/preload.ts')],
  outfile: path.join(rootDir, 'dist-electron/preload.js'),
  format: 'cjs',
});

await esbuild.build({
  ...sharedOptions,
  entryPoints: [path.join(rootDir, 'electron/webview-preload.ts')],
  outfile: path.join(rootDir, 'dist-electron/webview-preload.js'),
  format: 'cjs',
});

console.log('Electron build complete.');
