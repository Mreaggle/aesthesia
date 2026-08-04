import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { marked } from 'marked';
const root = new URL('../src/content/books/en/aesthesiad/', import.meta.url);
const out = new URL('../exports/', import.meta.url);
mkdirSync(out, { recursive: true });
for (let i = 1; i <= 5; i++) {
  const slug = `book-${String(i).padStart(2, '0')}`;
  const dir = new URL(`${slug}/`, root);
  const source = readdirSync(dir)
    .filter((name) => /\.mdx?$/.test(name))
    .map((name) => readFileSync(new URL(name, dir), 'utf8'))
    .join('\n');
  const body = source.replace(/^---[\s\S]*?---/, '');
  writeFileSync(
    new URL(`${slug}.html`, out),
    `<!doctype html><meta charset="utf-8"><title>${slug}</title><style>body{max-width:42rem;margin:auto;font:13pt/1.6 Georgia,serif}h2{break-before:page}@media print{body{margin:0}}</style>${marked.parse(body)}`,
  );
}
console.log('Printable HTML exports created in exports/.');
