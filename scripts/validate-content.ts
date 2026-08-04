import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const booksRoot = new URL('../src/content/books/en/aesthesiad/', import.meta.url);
for (let i = 1; i <= 5; i++) {
  const dir = new URL(`book-${String(i).padStart(2, '0')}/`, booksRoot);
  const markdown = readdirSync(dir).filter((name) => /\.mdx?$/.test(name));
  if (!markdown.length) throw new Error(`Book ${i} has no source.`);
  const text = markdown.map((name) => readFileSync(new URL(name, dir), 'utf8')).join('\n');
  const words = text
    .replace(/^---[\s\S]*?---/, '')
    .trim()
    .split(/\s+/).length;
  if (words < 6000) throw new Error(`Book ${i} has only ${words} words.`);
  if (!/^#{1,2}\s+Prologue/im.test(text) || !/^#{1,2}\s+Epilogue/im.test(text))
    throw new Error(`Book ${i} needs Prologue and Epilogue.`);
}
const pantheon = JSON.parse(
  readFileSync(new URL('../src/data/pantheon.json', import.meta.url), 'utf8'),
) as Array<{ slug: string; alt: string }>;
for (const deity of pantheon) {
  if (!existsSync(new URL(`../art/prompts/deities/${deity.slug}.md`, import.meta.url)))
    throw new Error(`Missing prompt: ${deity.slug}`);
  if (!existsSync(new URL(`../public/art/deities/${deity.slug}.webp`, import.meta.url)))
    throw new Error(`Missing deity image: ${deity.slug}`);
  if (!deity.alt.trim()) throw new Error(`Missing alt text: ${deity.slug}`);
}
const artworks = JSON.parse(
  readFileSync(new URL('../src/data/artworks.json', import.meta.url), 'utf8'),
) as {
  portraits: Array<{ slug: string; path: string; alt: string; placeholder: boolean }>;
  scenes: Array<{ slug: string; path: string; alt: string; placeholder: boolean }>;
};
for (const artwork of [...artworks.portraits, ...artworks.scenes]) {
  if (!artwork.alt.trim()) throw new Error(`Missing artwork alt text: ${artwork.slug}`);
  if (!existsSync(new URL(`../public${artwork.path}`, import.meta.url)))
    throw new Error(`Missing artwork file: ${artwork.path}`);
}
const forbidden = [
  /\bfiction\b/i,
  /\bworldbuilding\b/i,
  /constructed religion/i,
  /AI-generated religion/i,
  /scientifically proved/i,
  /dopamine is the happiness/i,
  /guaranteed cure/i,
];
const publicRoots = ['src/content', 'README.md', 'GOVERNANCE.md', 'CONTRIBUTING.md'];
function walk(path: string): string[] {
  if (!existsSync(path)) return [];
  return statSync(path).isDirectory()
    ? readdirSync(path).flatMap((name) => walk(join(path, name)))
    : [path];
}
for (const relative of publicRoots)
  for (const file of walk(new URL(`../${relative}`, import.meta.url).pathname)) {
    const text = readFileSync(file, 'utf8');
    for (const pattern of forbidden)
      if (pattern.test(text)) throw new Error(`Prohibited public expression ${pattern} in ${file}`);
  }
console.log('Books, prompts, generated art, alt text, and public-language audit valid.');
