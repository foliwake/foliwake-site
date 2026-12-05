// Renders social.html to styles/social.png (1200 × 630), the link-preview card of foliwake.org.
// Run from the repository root: node tools/social/render.mjs
// Needs Chromium's headless shell: set CHROME to its path, or install it with `npx playwright install chromium`.
// Needs ImageMagick (`magick`) to reduce the PNG to a palette: Foliwake sends the whole Git history with the code,
// so every committed image must stay small.
import { execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { createServer } from 'node:http';
import { homedir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUTPUT = path.join(ROOT, 'styles', 'social.png');
const RAW = `${OUTPUT}.raw.png`;
const TYPES = { '.html': 'text/html', '.woff2': 'font/woff2', '.png': 'image/png' };

function findChrome() {
  if (process.env.CHROME) return process.env.CHROME;
  const cache = path.join(homedir(), 'Library', 'Caches', 'ms-playwright');
  const shells = existsSync(cache) ? readdirSync(cache).filter((name) => name.startsWith('chromium_headless_shell-')) : [];
  for (const shell of shells.sort().reverse()) {
    const folder = path.join(cache, shell);
    for (const platform of readdirSync(folder)) {
      const binary = path.join(folder, platform, 'chrome-headless-shell');
      if (existsSync(binary)) return binary;
    }
  }
  throw new Error('Chromium headless shell not found: set CHROME to its path.');
}

function serveRepository() {
  const server = createServer((request, response) => {
    const file = path.join(ROOT, decodeURIComponent(new URL(request.url, 'http://x').pathname));
    if (!file.startsWith(ROOT) || !existsSync(file)) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream' });
    response.end(readFileSync(file));
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)));
}

// Asynchronous: the page is served by this same process, so a blocking call would never get its answers.
async function screenshot(url) {
  await promisify(execFile)(findChrome(), [
    '--headless',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--window-size=1200,630',
    '--virtual-time-budget=3000',
    `--screenshot=${RAW}`,
    url,
  ]);
}

// A palette of 64 colours keeps the flat card sharp at a fraction of the size of a true-colour PNG.
function optimise() {
  execFileSync('magick', [RAW, '-strip', '-dither', 'None', '-colors', '64', `PNG8:${OUTPUT}`]);
  execFileSync('rm', [RAW]);
}

const server = await serveRepository();
try {
  await screenshot(`http://127.0.0.1:${server.address().port}/tools/social/social.html`);
  optimise();
  console.log(`Wrote ${path.relative(ROOT, OUTPUT)}`);
} finally {
  server.close();
}
