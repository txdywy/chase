// After a deploy: the live pages must be exactly the ones this commit makes (their module URLs carry
// content hashes), and the files they ask for must be there. New versions take a moment to reach
// every Cloudflare location, so it keeps trying for two minutes.
//   node scripts/verify-live.mjs https://chase.hackx64.eu.org
import { readFileSync } from 'node:fs';
import { site } from './site.mjs';
import { gitRevision,makeBuildInfo } from './deployment-info.mjs';
import { readLiveIdentity } from './deployment-guard.mjs';
import { fileURLToPath } from 'node:url';

const base = process.argv[2];
const files = site();
const chase = readFileSync(new URL('../public/chase/index.html', import.meta.url), 'utf8');
const pages = { '/': files.get('index.html'), '/f1/': files.get('f1/index.html'), '/x/': files.get('x/index.html'), '/chase/': chase };
const URLS = /(?:href|src)="((?:\/(?:f1|x)\/|js\/)[^"]+\?v=[0-9a-f]{10})"/g;

async function check() {
  const bad = [];
  for (const [path, html] of Object.entries(pages)) {
    const r = await fetch(base + path, { headers: { 'cache-control': 'no-cache' } });
    const live = await r.text();
    const want = [...html.matchAll(URLS)].map((m) => m[1]);
    const missing = want.filter((u) => !live.includes(u));
    if (!r.ok || !want.length || missing.length) bad.push(`${path}: HTTP ${r.status}, ${missing.length} of ${want.length} files are not this version's`);
    else for (const u of path === '/f1/' ? [] : want.slice(-1)) {
      const f = await fetch(new URL(u, base + '/'));
      if (!f.ok || /html/.test(f.headers.get('content-type') || '')) bad.push(`${u}: HTTP ${f.status}`);
    }
  }
  const revision=gitRevision(fileURLToPath(new URL('../',import.meta.url)));
  if(revision.clean){
    const want=makeBuildInfo(files,revision),live=await readLiveIdentity(base);
    if(!live||!live.clean||live.commit!==want.commit||live.releaseSha256!==want.releaseSha256)bad.push('Production build identity differs from the deployed source');
  }
  return bad;
}
let bad = [];
for (let i = 0; i < 12; i++) {
  try {
    bad = await check();
  } catch (e) {
    bad = [String(e)];
  }
  if (!bad.length) {
    console.log('The live site is this version.');
    process.exit(0);
  }
  console.log(`Not yet: ${bad.join('; ')}`);
  await new Promise((r) => setTimeout(r, 10000));
}
console.error('The live site is not the version just deployed.');
process.exit(1);
