// Deploy recipe app to hadibtf.ir/recipes using FTPS (basic-ftp)
//
// Usage:
//   npm run deploy      build the Vite front-end and upload to public_html/recipes
//
// Credentials are read from environment variables or hardcoded defaults.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { Client } from 'basic-ftp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Credentials — update these as needed
const FTP_SERVER = process.env.FTP_SERVER || 'hadibtf.ir';
const FTP_USER = process.env.FTP_USER || 'hadibt';
const FTP_PASSWORD = process.env.FTP_PASSWORD || 'Z9p9JFcDe7UtZD';
const FTP_REMOTE_DIR = process.env.FTP_WEB_DIR || 'public_html/recipes';

const DIST_DIR = path.join(ROOT, 'dist');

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

  try {
    console.log(`==> Connecting to ${FTP_SERVER}...`);
    await client.access({
      host: FTP_SERVER,
      user: FTP_USER,
      password: FTP_PASSWORD,
      secure: true,
      secureOptions: { rejectUnauthorized: false },
    });

    // Ensure the remote directory exists — build it step by step
    // (ensureDir fails if intermediate dirs don't exist)
    const parts = FTP_REMOTE_DIR.split('/').filter(Boolean);
    console.log(`==> Ensuring remote directory: ${FTP_REMOTE_DIR}`);
    for (const part of parts) {
      try {
        await client.cd(part);
      } catch {
        await client.send(`MKD ${part}`);
        await client.cd(part);
      }
    }

    // Upload all files from dist/
    console.log(`==> Uploading ${DIST_DIR} to ${FTP_REMOTE_DIR}...`);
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
  console.log(`\nDone. App should be live at https://hadibtf.ir/recipes/\n`);
}

main();