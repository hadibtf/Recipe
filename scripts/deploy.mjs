// Build and synchronize the Recipe app over explicit FTPS with WinSCP.
// Credentials are read from deploy.env or the current shell environment.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DEPLOY_ENV_PATH = path.join(ROOT, 'deploy.env');
const DIST_DIR = path.join(ROOT, 'dist');

if (fs.existsSync(DEPLOY_ENV_PATH)) {
  process.loadEnvFile(DEPLOY_ENV_PATH);
}

const FTP_SERVER = process.env.FTP_SERVER;
const FTP_USER = process.env.FTP_USER;
const FTP_PASSWORD = process.env.FTP_PASSWORD;
const FTP_REMOTE_DIR = process.env.FTP_REMOTE_DIR;
const WINSCP_CANDIDATES = [
  process.env.WINSCP_PATH,
  process.env.LOCALAPPDATA &&
    path.join(process.env.LOCALAPPDATA, 'Programs', 'WinSCP', 'WinSCP.com'),
  process.env['ProgramFiles(x86)'] &&
    path.join(process.env['ProgramFiles(x86)'], 'WinSCP', 'WinSCP.com'),
  process.env.ProgramFiles &&
    path.join(process.env.ProgramFiles, 'WinSCP', 'WinSCP.com'),
].filter(Boolean);

function requireDeployValue(name, value) {
  if (!value) {
    console.error(`Missing ${name}. Add it to deploy.env or set it in your shell.`);
    process.exit(1);
  }

  return value;
}

function findWinScp() {
  return WINSCP_CANDIDATES.find((candidate) => fs.existsSync(candidate)) || null;
}

function winScpUrlPart(value) {
  return encodeURIComponent(value).replace(/[!'()*]/g, (char) =>
    `%${char.charCodeAt(0).toString(16).toUpperCase()}`,
  );
}

function winScpQuote(value) {
  return String(value).replace(/"/g, '""');
}

function build() {
  console.log('==> Building front-end (Vite)...');
  const result = spawnSync('npm', ['run', 'build'], {
    cwd: ROOT,
    stdio: 'inherit',
    shell: true,
    windowsHide: true,
  });

  if (result.error) console.error(result.error.message);
  if (result.status !== 0) {
    console.error('Build failed.');
    process.exit(1);
  }
}

function deployWithWinScp() {
  const ftpServer = requireDeployValue('FTP_SERVER', FTP_SERVER);
  const ftpUser = requireDeployValue('FTP_USER', FTP_USER);
  const ftpPassword = requireDeployValue('FTP_PASSWORD', FTP_PASSWORD);
  const ftpRemoteDir = requireDeployValue('FTP_REMOTE_DIR', FTP_REMOTE_DIR);
  const winScp = findWinScp();

  if (!winScp) {
    console.error(
      'WinSCP.com was not found. Install WinSCP or set WINSCP_PATH in deploy.env.',
    );
    process.exit(1);
  }

  const tempScript = path.join(os.tmpdir(), `recipe_winscp_${process.pid}.txt`);
  const sessionUrl =
    `ftp://${winScpUrlPart(ftpUser)}:${winScpUrlPart(ftpPassword)}` +
    `@${ftpServer}/`;
  const commands = [
    'option batch abort',
    'option confirm off',
    `open ${sessionUrl} -explicit -certificate=*`,
    `synchronize remote "${winScpQuote(DIST_DIR)}" "${winScpQuote(ftpRemoteDir)}"`,
    'exit',
  ];

  try {
    fs.writeFileSync(tempScript, `${commands.join('\n')}\n`, {
      encoding: 'utf8',
      mode: 0o600,
    });

    console.log(`==> Connecting to ${ftpServer} with WinSCP FTPS...`);
    console.log(`==> Synchronizing dist/ to ${ftpRemoteDir}...`);
    const result = spawnSync(
      winScp,
      [`/script=${tempScript}`, '/ini=nul', '/nointeractiveinput'],
      {
        cwd: ROOT,
        encoding: 'utf8',
        windowsHide: true,
      },
    );

    const safeOutput = (output) =>
      output ? output.split(ftpPassword).join('[redacted]') : '';
    if (result.stdout) process.stdout.write(safeOutput(result.stdout));
    if (result.stderr) process.stderr.write(safeOutput(result.stderr));

    if (result.error) {
      console.error(`WinSCP failed to start: ${result.error.message}`);
      process.exitCode = 1;
      return;
    }

    if (result.status !== 0) {
      console.error(`WinSCP deployment failed (exit code ${result.status}).`);
      process.exitCode = result.status || 1;
      return;
    }

    console.log('==> Upload complete!');
    console.log('Done. App should be live at https://recipe.hadibtf.ir');
  } finally {
    try {
      fs.unlinkSync(tempScript);
    } catch {
      // Remove the temporary script containing this deploy's credentials.
    }
  }
}

build();
deployWithWinScp();
