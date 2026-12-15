// Bundles src/ (game + three.js) into one file: public/js/chase.js.
//   node scripts/build.mjs           build (then stamps index.html)
//   node scripts/build.mjs --watch   rebuild on change
//   node scripts/build.mjs --check   exit 1 if the committed bundle is out of date (CI)
import { build, context } from 'esbuild';
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const out = join(root, 'public', 'js', 'chase.js');
const opts = {
  entryPoints: [join(root, 'src', 'main.js')],
  bundle: true,
  format: 'esm',
  minify: true,
  target: 'es2022',
  legalComments: 'eof',
  charset: 'utf8',
  logLevel: 'warning',
  outfile: out,
};

const args = process.argv.slice(2);
const stamp = () => execFileSync(process.execPath, [join(here, 'stamp.mjs')], { stdio: 'inherit' });

if (args.includes('--check')) {
  const r = await build({ ...opts, write: false });
  const fresh = r.outputFiles[0].text;
  if (!existsSync(out) || readFileSync(out, 'utf8') !== fresh) {
    console.error('public/js/chase.js is out of date. Run `npm run build` and commit the result.');
    process.exit(1);
  }
  console.log('bundle ok');
} else if (args.includes('--watch')) {
  const ctx = await context({ ...opts, minify: false, sourcemap: 'inline', plugins: [{ name: 'stamp', setup: (b) => b.onEnd(() => stamp()) }] });
  await ctx.watch();
  console.log('watching src/ …');
} else {
  await build(opts);
  stamp();
}
