import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const studioDir = path.join(rootDir, 'studio');
const sanityBin = path.join(
  studioDir,
  'node_modules',
  '.bin',
  process.platform === 'win32' ? 'sanity.cmd' : 'sanity'
);

function runNpm(args) {
  const npmExe = process.platform === 'win32'
    ? path.join(path.dirname(process.execPath), 'npm.cmd')
    : 'npm';
  const result = process.platform === 'win32'
    ? spawnSync('cmd.exe', ['/c', npmExe, ...args], { cwd: studioDir, stdio: 'inherit' })
    : spawnSync(npmExe, args, { cwd: studioDir, stdio: 'inherit' });

  if (result.status !== 0) {
    process.exit(result.status || 1);
  }
}

if (!fs.existsSync(sanityBin)) {
  runNpm(['ci', '--no-audit', '--no-fund']);
}

runNpm(['exec', '--', 'sanity', 'build', '../dist/admin', '-y']);

const adminHtmlPath = path.join(rootDir, 'dist', 'admin', 'index.html');
if (fs.existsSync(adminHtmlPath)) {
  const html = fs.readFileSync(adminHtmlPath, 'utf8');
  const fixed = html.replace(/(href|src)="\/static\//g, '$1="/admin/static/');
  if (fixed !== html) fs.writeFileSync(adminHtmlPath, fixed, 'utf8');
}
