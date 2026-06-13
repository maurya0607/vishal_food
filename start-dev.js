import { spawn } from 'child_process';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const CYAN   = '\x1b[36m';
const YELLOW = '\x1b[33m';
const RED    = '\x1b[31m';
const RESET  = '\x1b[0m';
const BOLD   = '\x1b[1m';

function prefix(name, color) {
  return `${BOLD}${color}[${name}]${RESET}`;
}

function spawnProc(label, color, command, args, cwd) {
  const proc = spawn(command, args, { cwd, shell: true });

  proc.stdout.on('data', (data) => {
    data.toString().split('\n').forEach(line => {
      if (line.trim()) console.log(`${prefix(label, color)} ${line}`);
    });
  });

  proc.stderr.on('data', (data) => {
    data.toString().split('\n').forEach(line => {
      if (line.trim()) console.error(`${prefix(label, RED)} ${line}`);
    });
  });

  proc.on('close', (code) => {
    if (code !== 0 && code !== null) {
      console.log(`${prefix(label, RED)} exited with code ${code}`);
    }
  });

  return proc;
}

const serverDir = join(__dirname, 'server');

console.log(`\n${BOLD}${CYAN}Starting Backend Server...${RESET}`);
console.log(`${BOLD}${YELLOW}Starting Frontend (Vite)...${RESET}\n`);

const server = spawnProc('SERVER', CYAN,   'npm', ['run', 'dev'], serverDir);
const client = spawnProc('CLIENT', YELLOW, 'npx', ['vite'],       __dirname);

// Ctrl+C se dono band ho jayein
process.on('SIGINT', () => {
  server.kill('SIGINT');
  client.kill('SIGINT');
  process.exit(0);
});
