import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const files = (path: string): string[] =>
  readdirSync(path).flatMap((name) => {
    const item = join(path, name);
    return statSync(item).isDirectory() ? files(item) : [item];
  });
const broken: string[] = [];
for (const file of files(dist).filter((path) => extname(path) === '.html')) {
  const html = readFileSync(file, 'utf8');
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const ref = match[1];
    if (!ref || /^(?:https?:|mailto:|#|data:)/.test(ref)) continue;
    const clean = ref.split('#')[0]?.split('?')[0] ?? '';
    if (!clean.startsWith('/aesthesia/')) continue;
    const relative = clean.slice('/aesthesia/'.length);
    const target = join(dist, relative);
    const candidates = [target, join(target, 'index.html')];
    if (!candidates.some(existsSync)) broken.push(`${file.replace(dist, '')} → ${ref}`);
  }
}
if (broken.length) throw new Error(`Broken internal links:\n${broken.join('\n')}`);
console.log('Built-link audit valid: all internal href/src targets exist.');
