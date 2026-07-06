import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const services = [
  { name: 'backend', cwd: path.join(rootDir, 'backend') },
  { name: 'frontend', cwd: path.join(rootDir, 'frontend') },
];

let stopping = false;
const children = services.map(({ name, cwd }) => {
  const child = spawn(npmCommand, ['run', 'dev'], {
    cwd,
    env: { ...process.env, FORCE_COLOR: '1' },
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });

  child.serviceName = name;
  return child;
});

function stopChild(child) {
  if (!child.pid || child.exitCode !== null) return;

  if (process.platform === 'win32') {
    spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], {
      stdio: 'ignore',
      windowsHide: true,
    });
  } else {
    child.kill('SIGTERM');
  }
}

function shutdown(exitCode = 0) {
  if (stopping) return;
  stopping = true;
  children.forEach(stopChild);
  process.exit(exitCode);
}

for (const child of children) {
  child.on('error', (error) => {
    console.error(`[${child.serviceName}] Không thể khởi động:`, error.message);
    shutdown(1);
  });

  child.on('exit', (code, signal) => {
    if (stopping) return;
    if (signal) {
      console.error(`[${child.serviceName}] Đã dừng bởi signal ${signal}.`);
    } else if (code !== 0) {
      console.error(`[${child.serviceName}] Đã dừng với mã lỗi ${code}.`);
    }
    shutdown(code ?? 1);
  });
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));
