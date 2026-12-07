// Deploy recipe app to hadibtf.ir/recipes using FTPS (basic-ftp)
//
// Usage:
//   npm run deploy      build the Vite front-end and upload to public_html/recipes
//
// Credentials are read from deploy.env or the current shell environment.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import process from 'node:process';
import { Client } from 'basic-ftp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const DEPLOY_ENV_PATH = path.join(ROOT, 'deploy.env');

if (fs.existsSync(DEPLOY_ENV_PATH)) {
  process.loadEnvFile(DEPLOY_ENV_PATH);
}

const FTP_SERVER = process.env.FTP_SERVER;
const FTP_USER = process.env.FTP_USER;
const FTP_PASSWORD = process.env.FTP_PASSWORD;
const FTP_REMOTE_DIR = process.env.FTP_REMOTE_DIR;

const DIST_DIR = path.join(ROOT, 'dist');

function requireDeployValue(name, value) {
  if (!value) {
    console.error(`Missing ${name}. Add it to deploy.env or set it in your shell.`);
    process.exit(1);
  }

  return value;
}

function build() {
  console.log('==> Building front-end (Vite)...');
  const r = spawnSync('npm', ['run', 'build'], {
    cwd: ROOT, stdio: 'inherit', shell: true,
  });
  if (r.error) console.error(r.error.message);
  if (r.status !== 0) {
    console.error('Build failed.');
    process.exit(1);
  }
}

async function deployFtp() {
  const client = new Client();
  client.ftp.verbose = false;
  const ftpServer = requireDeployValue('FTP_SERVER', FTP_SERVER);
  const ftpUser = requireDeployValue('FTP_USER', FTP_USER);
  const ftpPassword = requireDeployValue('FTP_PASSWORD', FTP_PASSWORD);
  const ftpRemoteDir = requireDeployValue('FTP_REMOTE_DIR', FTP_REMOTE_DIR);

  try {
    console.log(`==> Connecting to ${ftpServer}...`);
    await client.access({
      host: ftpServer,
      user: ftpUser,
      password: ftpPassword,
      secure: true,
      secureOptions: { rejectUnauthorized: false },
    });

    // Ensure the remote directory exists — build it step by step
    // (ensureDir fails if intermediate dirs don't exist)
    const parts = ftpRemoteDir.split('/').filter(Boolean);
    console.log(`==> Ensuring remote directory: ${ftpRemoteDir}`);
    for (const part of parts) {
      try {
        await client.cd(part);
      } catch {
        await client.send(`MKD ${part}`);
        await client.cd(part);
      }
    }

    // Upload all files from dist/
    console.log(`==> Uploading ${DIST_DIR} to ${ftpRemoteDir}...`);
    await client.uploadFromDir(DIST_DIR);

    console.log('==> Upload complete!');
  } catch (err) {
    console.error('FTP error:', err.message);
    process.exit(1);
  } finally {
    client.close();
  }
}

async function main() {
  build();
  await deployFtp();
  console.log(`\nDone. App should be live at https://recipe.hadibtf.ir`);
}

main();
