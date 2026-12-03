import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync, existsSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
// Isolated Vite builds prevent CSS, asset, and router collisions.
for (const [workspace, targets] of [
  ['@workshop/travel', ['tp4', 'tp5']],
]) {
  for (const target of targets) {
    execFileSync(npm, ['run', 'build', '-w', workspace, '--', '--base', `/${target}/`, '--outDir', `../../dist/${target}`], { stdio: 'inherit', env: { ...process.env, VITE_BASE_PATH: `/${target}` } });
  }
}
// Add other applications here when they are migrated or implemented.
if (existsSync('apps/portal')) cpSync('apps/portal', 'dist', { recursive: true, filter: (path) => !path.endsWith('README.md') });
