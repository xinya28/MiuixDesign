// Minimal local Markdown link checker (does not access the network).
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(import.meta.dirname, '..');
const files = ['README.md', ...fs.readdirSync(path.join(root, 'docs')).filter(f => f.endsWith('.md')).map(f => 'docs/' + f)];
for (const dir of ['android', 'windows-cpp', 'windows-csharp']) {
  const p = path.join(root, dir, 'README.md'); if (fs.existsSync(p)) files.push(dir + '/README.md');
}
const missing = [];
let total = 0;
for (const rel of files) {
  const abs = path.join(root, rel); const dir = path.dirname(abs); const text = fs.readFileSync(abs, 'utf8');
  const targets = [];
  for (const m of text.matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)) targets.push(m[1].trim().replace(/^<|>$/g, ''));
  for (const m of text.matchAll(/<(?:img|a)\b[^>]*?\b(?:src|href)="([^"]+)"/gi)) targets.push(m[1]);
  for (let t of targets) {
    if (!t || /^(https?:|mailto:|tel:|#|data:)/i.test(t)) continue;
    if (t.includes('$') || t.includes('{')) continue;
    t = t.split('#')[0].split('?')[0];
    if (!t) continue;
    total++;
    const target = path.resolve(dir, decodeURIComponent(t));
    if (!fs.existsSync(target)) missing.push(rel + ' -> ' + t);
  }
}
console.log('Checked ' + total + ' local links in ' + files.length + ' Markdown files.');
if (missing.length) { console.error('Missing targets:\n' + missing.join('\n')); process.exit(1); }
console.log('All local Markdown link targets exist.');
