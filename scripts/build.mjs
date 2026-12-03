import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync, existsSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
// Each independent Vite application is built with its own public base path.
for (const [workspace, targets] of [
  ['@workshop/tp1', ['tp1']],
  ['@workshop/tp2', ['tp2']],
  ['@workshop/tp3', ['tp3']],
  ['@workshop/travel', ['tp4', 'tp5']],
  ['@workshop/tp6', ['tp6']],
]) {
  for (const target of targets) {
    execFileSync(npm, ['run', 'build', '-w', workspace, '--', '--base', `/${target}/`, '--outDir', `../../dist/${target}`], {
      stdio: 'inherit',
      env: { ...process.env, VITE_BASE_PATH: `/${target}` }
    });
  }
}
if (existsSync('apps/portal')) cpSync('apps/portal', 'dist', { recursive: true, filter: path => !path.endsWith('README.md') });
