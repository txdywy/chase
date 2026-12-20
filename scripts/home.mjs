// Keep the site's original title at / while serving the same game and assets.
import {readFileSync, writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

export function homepage(html) {
  if (!html.includes('<script type="module" src="/f1/src/main.js?')) throw new Error('Missing F1 module');
  return html.replace(/<title>[^<]*<\/title>/, '<title>橘宝快逃 CHASE</title>');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const game = readFileSync(new URL('../public/f1/index.html', import.meta.url), 'utf8');
  writeFileSync(new URL('../public/index.html', import.meta.url), homepage(game));
}
