// Adds ?v=<content hash> to every local module URL so browsers and the CDN can
// cache /js/* forever and still pick up a new version right after a deploy.
//   node scripts/stamp.mjs          rewrite the files in public/
//   node scripts/stamp.mjs --check  exit 1 if anything is out of date (CI)
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const jsDir = join(root, 'js');
const check = process.argv.includes('--check');

const files = new Map(); // relative path -> text
files.set('chase/index.html', readFileSync(join(root, 'chase/index.html'), 'utf8'));
for (const f of readdirSync(jsDir)) if (f.endsWith('.js')) files.set('js/' + f, readFileSync(join(jsDir, f), 'utf8'));
const original = new Map(files);

const hashOf = (text) => createHash('sha256').update(text).digest('hex').slice(0, 10);
// './name.js' or './name.js?v=abc' inside JS; 'js/name.js' (+?v) inside HTML
const JS_REF = /(['"])\.\/([\w-]+\.js)(?:\?v=[0-9a-f]+)?\1/g;
const HTML_REF = /((?:src|href)=")(js\/[\w-]+\.js)(?:\?v=[0-9a-f]+)?(")/g;

for (let pass = 0; pass < 8; pass++) {
  let changed = false;
  const hashes = new Map();
  for (const [p, t] of files) if (p.startsWith('js/')) hashes.set(p, hashOf(t));
  for (const [p, t] of files) {
    let next;
    if (p === 'chase/index.html') {
      next = t.replace(HTML_REF, (m, a, ref, b) => {
        if (!hashes.has(ref)) throw new Error(`index.html references missing ${ref}`);
        return `${a}${ref}?v=${hashes.get(ref)}${b}`;
      });
    } else {
      next = t.replace(JS_REF, (m, q, name) => {
        const ref = 'js/' + name;
        if (!hashes.has(ref)) throw new Error(`${p} imports missing ${ref}`);
        return `${q}./${name}?v=${hashes.get(ref)}${q}`;
      });
    }
    if (next !== t) {
      files.set(p, next);
      changed = true;
    }
  }
  if (!changed) break;
}

let stale = 0;
for (const [p, t] of files) {
  if (t === original.get(p)) continue;
  stale++;
  if (check) console.error(`out of date: public/${p}`);
  else writeFileSync(join(root, p), t);
}
if (check && stale) {
  console.error('Run `npm run stamp` and commit the result.');
  process.exit(1);
}
console.log(check ? 'stamps ok' : `stamped ${stale} file(s)`);
