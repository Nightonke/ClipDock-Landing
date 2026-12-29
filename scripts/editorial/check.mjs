// Check the published prose, excluding the repeated navigation, image captions and UI.
import { parse } from 'parse5';
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const output = path.join(root, '.deploy/editorial');
rmSync(output, { force: true, recursive: true });
mkdirSync(output, { recursive: true });
const registry = JSON.parse(execFileSync('node', ['scripts/export-locale-registry.cjs'], { cwd: root }));
const attr = (node, name) => node.attrs?.find(a => a.name === name)?.value;
const words = node => node.value ?? (node.childNodes ?? []).map(words).join('');
function collect(node, prose, body = false) {
  const cls = attr(node, 'class')?.split(/\s+/) ?? [];
  if (node.tagName === 'meta' && attr(node, 'name') === 'description') {
    prose.push(attr(node, 'content'));
  }
  if (node.tagName === 'h1' || cls.includes('tutorial-lead') ||
      (body && ['h2', 'h3', 'p', 'summary'].includes(node.tagName) && !cls.includes('tutorial-step-index'))) {
    const line = words(node).trim().replace(/\s+/g, ' ');
    // Preserve heading semantics for textlint's sentence and punctuation checks.
    const label = node.tagName !== 'p' || node.childNodes.some(child => child.tagName === 'a');
    if (line) prose.push(label ? '## ' + line : line);
    return;
  }
  if (['nav', 'figure', 'aside', 'script', 'style'].includes(node.tagName)) return;
  for (const child of node.childNodes ?? []) collect(child, prose, body || cls.includes('tutorial-body'));
}
const files = [], ja = [];
for (const [locale, slugs] of Object.entries(registry.publishedTutorialsByLocale)) {
  for (const slug of slugs) {
    const html = path.join(root, 'dist', locale === registry.defaultLocale ? '' : locale, 'articles', slug, 'index.html');
    const prose = [];
    collect(parse(readFileSync(html, 'utf8')), prose);
    if (prose.length < 10) throw new Error('Incomplete article ' + html);
    const file = path.join(output, locale + '-' + slug + '.md');
    writeFileSync(file, prose.join('\n\n') + '\n');
    files.push(file);
    if (locale === 'ja') ja.push(file);
  }
}
function run(bin, args, inputs, tool) {
  const result = spawnSync(bin, [...args, ...inputs], { cwd: here, encoding: 'utf8', maxBuffer: 32*1024*1024 });
  if (result.error) throw result.error;
  if (![0, 1].includes(result.status)) throw new Error(result.stderr);
  const data = JSON.parse(result.stdout);
  writeFileSync(path.join(output, tool + '.json'), JSON.stringify(data, null, 2));
  const count = tool === 'textlint' ? data.reduce((n,r) => n+r.messages.length,0) : Object.values(data).flat().length;
  console.log(tool, inputs.length, 'articles,', count, 'findings in', output);
  if (count || result.status) process.exitCode = 1;
}
run(process.env.VALE_BIN ? path.resolve(process.env.VALE_BIN) : 'vale', ['--config=.vale.ini', '--output=JSON'], files, 'vale');
run(path.join(here, 'node_modules/.bin/textlint'), ['--config', '.textlintrc.json', '--format', 'json'], ja, 'textlint');
