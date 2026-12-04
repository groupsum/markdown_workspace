import { execFileSync, execSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const repository = 'https://github.com/groupsum/mdwrkcom-content-pack.git';
const workspace = mkdtempSync(join(tmpdir(), 'mdwrk-content-pack-'));

try {
  execFileSync('git', ['clone', '--depth', '1', repository, '.'], {
    cwd: workspace,
    stdio: 'inherit',
  });
  execFileSync('git', ['rev-parse', 'HEAD'], { cwd: workspace, stdio: 'inherit' });

  const npmOptions = {
    cwd: workspace,
    shell: process.platform === 'win32',
    stdio: 'inherit',
  };
  execSync('npm ci --ignore-scripts --no-audit --no-fund', npmOptions);
  execSync('npm test', npmOptions);
} finally {
  rmSync(workspace, { recursive: true, force: true });
}

