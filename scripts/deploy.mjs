// Upload the built site (dist/) to the web host over FTPS (FTP over TLS).
//
// Credentials come from environment variables, or from a local `.env.deploy` file
// (git-ignored, see .env.deploy.example). They are never stored in code.
//
//   npm run deploy            → build, then upload dist/ to FTP_REMOTE_DIR
//   npm run deploy:check      → connect and list the remote folder only (no upload)
//
// Existing files on the server are overwritten but never deleted.
import { Client } from 'basic-ftp';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const checkOnly = process.argv.includes('--check');

const env = (k, fallback) => process.env[k] ?? fallback;
const host = env('FTP_HOST');
const user = env('FTP_USER');
const password = env('FTP_PASSWORD');
const remoteDir = env('FTP_REMOTE_DIR', 'public_html');
const mode = env('FTP_SECURE', 'explicit'); // 'explicit' (port 21, AUTH TLS) or 'implicit' (port 990)
const port = Number(env('FTP_PORT', mode === 'implicit' ? 990 : 21));

const missing = ['FTP_HOST', 'FTP_USER', 'FTP_PASSWORD'].filter((k) => !process.env[k]);
if (missing.length) {
  console.error(`Missing ${missing.join(', ')}. Copy .env.deploy.example to .env.deploy and fill it in, or set them in your terminal.`);
  process.exit(1);
}
if (!checkOnly && !existsSync(join(dist, 'index.html'))) {
  console.error('dist/index.html not found. Run `npm run build` first.');
  process.exit(1);
}

const client = new Client(60_000);
client.ftp.verbose = false;
try {
  console.log(`Connecting to ${host}:${port} (FTPS ${mode}) as ${user}…`);
  await client.access({ host, port, user, password, secure: mode === 'implicit' ? 'implicit' : true });
  await client.ensureDir(remoteDir);
  if (checkOnly) {
    const list = await client.list();
    console.log(`Connected. ${remoteDir}/ contains ${list.length} item(s):`);
    for (const f of list.slice(0, 30)) console.log(`  ${f.isDirectory ? 'd' : '-'} ${f.name}`);
  } else {
    console.log(`Uploading dist/ → ${remoteDir}/ …`);
    await client.uploadFromDir(dist);
    console.log(`Done. Uploaded the site to ${remoteDir}/.`);
  }
} catch (err) {
  console.error('Deploy failed:', err.message);
  process.exitCode = 1;
} finally {
  client.close();
}
