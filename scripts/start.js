const http = require('http');
const { spawn } = require('child_process');

const args = process.argv.slice(2);
const portIndex = args.indexOf('--port');
const hostIndex = args.indexOf('--host');
const port = portIndex >= 0 ? Number(args[portIndex + 1]) : 8000;
const host = hostIndex >= 0 ? args[hostIndex + 1] : '127.0.0.1';
const checkHost = host === '0.0.0.0' ? '127.0.0.1' : host;
let started = false;

function start() {
  if (started) return;
  started = true;

  const nodeOptions = process.env.NODE_OPTIONS || '';
  const child = spawn(
    process.execPath,
    [require.resolve('gatsby/cli.js'), 'develop', ...args],
    {
      stdio: 'inherit',
      env: {
        ...process.env,
        NODE_DEV: 'development',
        NODE_OPTIONS: nodeOptions.includes('--openssl-legacy-provider')
          ? nodeOptions
          : `${nodeOptions} --openssl-legacy-provider`.trim(),
      },
    }
  );

  child.on('exit', code => process.exit(code || 0));
  process.on('SIGINT', () => child.kill('SIGINT'));
  process.on('SIGTERM', () => child.kill('SIGTERM'));
}

const request = http.get(
  { host: checkHost, port, path: '/', timeout: 2000 },
  response => {
    response.resume();
    if (response.statusCode >= 200 && response.statusCode < 400) {
      console.log(`Resume Generator is already running at http://localhost:${port}/`);
      console.log(`Edit: http://localhost:${port}/?mode=edit`);
      return;
    }
    console.error(
      `Port ${port} is occupied by an unhealthy service (HTTP ${response.statusCode}). Stop it before starting again.`
    );
    process.exitCode = 1;
  }
);

request.on('timeout', () => request.destroy());
request.on('error', start);
