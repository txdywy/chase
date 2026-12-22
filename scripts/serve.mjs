// Tiny zero-dependency static server for local play and the browser tests: the site as Wrangler
// publishes it (scripts/site.mjs), made afresh from public/ for every page load.
//   node scripts/serve.mjs [port]
// startServer(port, host, {headers: true}) also sends the headers in public/_headers.
import { site } from './site.mjs';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { join, dirname, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const TYPES = {
  '.csv': 'text/csv; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png',
};

// public/_headers, the way Cloudflare reads it: every rule that matches counts, and the same header
// from two rules is joined with a comma.
export function headerRules(text = readFileSync(join(root, '_headers'), 'utf8')) {
  const rules = [];
  for (const line of text.split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    if (!/^\s/.test(line)) rules.push({ path: line.trim(), set: [] });
    else {
      const k = line.indexOf(':');
      rules.at(-1).set.push([line.slice(0, k).trim().toLowerCase(), line.slice(k + 1).trim()]);
    }
  }
  return (path) => {
    const out = {};
    for (const r of rules) {
      const hit = r.path.endsWith('*') ? path.startsWith(r.path.slice(0, -1)) : path === r.path;
      if (hit) for (const [k, v] of r.set) out[k] = out[k] ? `${out[k]}, ${v}` : v;
    }
    return out;
  };
}

export function startServer(port = 0, host = '127.0.0.1', { headers = false } = {}) {
  let files = site();
  const rules = headers ? headerRules() : null;
  const server = createServer(async (req, res) => {
    try {
      const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      let p = url;
      // (Cloudflare redirects /f1 to /f1/ and so on)
      if (['/f1', '/chase', '/x'].includes(p)) p += '/';
      if (p.endsWith('/')) {
        p += 'index.html';
        files = site();
      }
      let body = files.get(p.slice(1));
      const file = normalize(join(root, p));
      if (body === undefined) {
        if (!file.startsWith(root)) throw new Error('outside root');
        const s = await stat(file);
        if (!s.isFile()) throw new Error('not a file');
        body = await readFile(file);
      }
      res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream', 'cache-control': 'no-cache', ...(rules ? rules(url) : {}) });
      res.end(body);
    } catch (e) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('not found');
    }
  });
  return new Promise((resolve) => server.listen(port, host, () => resolve(server)));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const port = Number(process.argv[2]) || 8080;
  const host = process.env.HOST || '127.0.0.1';
  startServer(port, host).then(() => console.log(`FORMULA 26: http://${host}:${port}/  橘宝快逃: http://${host}:${port}/chase/  夜班特快: http://${host}:${port}/x/`));
}
