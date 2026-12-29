import { execFileSync } from 'node:child_process';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { downloadPublishedMedia, loadMirrorManifest } from './download-published-media.mjs';

const sha256 = data => createHash('sha256').update(data).digest('hex');

const config = JSON.parse(await readFile(new URL('../deployment.json', import.meta.url), 'utf8'));
const publishedMedia = JSON.parse(await downloadPublishedMedia(`${config.mediaBaseUrl}/manifest.json`));
// Image encoders can produce different bytes on macOS and Linux. Verify the
// original inputs, then reuse the exact published derivatives before building.
const sourceFiles = new Map();
async function visitSource(dir, prefix = '') {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || (!prefix && entry.name === 'optimized')) continue;
    const relative = prefix + entry.name;
    if (entry.isDirectory()) await visitSource(path.join(dir, entry.name), relative + '/');
    else sourceFiles.set(relative, sha256(await readFile(path.join(dir, entry.name))));
  }
}
await visitSource('public/assets');
const originalFiles = publishedMedia.files.filter(file => !file.path.startsWith('optimized/'));
if (sourceFiles.size !== originalFiles.length || originalFiles.some(file => sourceFiles.get(file.path) !== file.sha256)) {
  throw new Error('Original media changed. Publish the new media release and update deployment.json before publishing pages.');
}
const derivatives = publishedMedia.files.filter(file => file.path.startsWith('optimized/'));
await mkdir('public/assets/optimized', { recursive: true });
await Promise.all(Array.from({ length: 8 }, async () => {
  while (derivatives.length) {
    const file = derivatives.shift();
    if (!/^optimized\/[a-f0-9]{16}-\d+\.webp$/.test(file.path)) throw new Error('Unexpected derivative path');
    const destination = path.join('public/assets', file.path);
    try { if (sha256(await readFile(destination)) === file.sha256) continue; } catch {}
    const data = await downloadPublishedMedia(`${config.mediaBaseUrl}/assets/${file.path}`, { maxTime: 60, maxBytes: 16 * 1024 * 1024 });
    if (sha256(data) !== file.sha256) throw new Error(`Published derivative hash mismatch: ${file.path}`);
    await writeFile(destination, data);
  }
}));
execFileSync('npm', ['run', 'media:prepare'], { stdio: 'inherit' });
execFileSync('node', ['scripts/prepare-media.mjs', '--demos'], { stdio: 'inherit' });
const staged = JSON.parse(await readFile(new URL('../.deploy/media-manifest.json', import.meta.url), 'utf8'));
const demos = JSON.parse(await readFile(new URL('../.deploy/demo-manifest.json', import.meta.url), 'utf8'));

function checkManifest(base, expected, published) {
  if (published.release !== expected.release || published.files.length !== expected.files.length) throw new Error(`Media manifest mismatch at ${base}`);
  const byPath = new Map(published.files.map(file => [file.path, file]));
  for (const file of expected.files) {
    const actual = byPath.get(file.path);
    if (actual?.sha256 !== file.sha256 || actual.bytes !== file.bytes) throw new Error(`Published asset differs: ${base}/assets/${file.path}`);
  }
  console.log(`Confirmed ${published.files.length} published assets at ${base}`);
}

// Both releases share the same regional redirect. A broken regional certificate
// must switch both to the byte-verified site copies, including the demo buttons.
const releases = [
  { base: config.mediaBaseUrl, expected: staged, published: publishedMedia, local: 'dist/assets' },
  { base: config.demoBaseUrl, expected: demos, published: JSON.parse(await downloadPublishedMedia(`${config.demoBaseUrl}/manifest.json`)), local: 'dist' },
];
let useCDN = true;
for (const { base, expected, published } of releases) {
  if (!base.endsWith(`/releases/${expected.release}`)) {
    throw new Error(`Media changed to release ${expected.release}. Publish and verify the new release, then update deployment.json.`);
  }
  checkManifest(base, expected, published);
  if (config.tencentOrigin && useCDN) {
    const mirror = `${config.tencentOrigin}/releases/${expected.release}`;
    const data = await loadMirrorManifest(`${mirror}/manifest.json`);
    if (data) checkManifest(mirror, expected, JSON.parse(data));
    else useCDN = false;
  }
}
execFileSync('npm', ['run', 'build'], { stdio: 'inherit', env: {
  ...process.env,
  PUBLIC_MEDIA_BASE_URL: useCDN ? config.mediaBaseUrl : '',
  PUBLIC_DEMO_BASE_URL: useCDN ? config.demoBaseUrl : '',
} });
for (const { local, expected } of releases) {
  for (const file of expected.files) {
    if (sha256(await readFile(path.join(local, file.path))) !== file.sha256) {
      throw new Error('Same-origin asset mismatch: ' + file.path);
    }
  }
  console.log(`Verified ${expected.files.length} same-origin assets in ${local}`);
}
execFileSync('python3', ['scripts/verify-site.py'], { stdio: 'inherit' });

execFileSync('python3', ['scripts/verify-locales.py'], { stdio: 'inherit' });
execFileSync('python3', ['scripts/verify-platforms.py'], { stdio: 'inherit' });
