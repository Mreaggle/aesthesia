import { existsSync, readFileSync } from 'node:fs';
const root = new URL('../translations/pt-BR/', import.meta.url);
const canonicalPantheon = JSON.parse(
  readFileSync(new URL('../src/data/pantheon.json', import.meta.url), 'utf8'),
) as Array<{ slug: string }>;
const required = [
  'interface.json',
  'glossary.json',
  'institutional.json',
  'foundations.json',
  'pantheon.json',
  ...Array.from({ length: 5 }, (_, i) => `summaries/book-${String(i + 1).padStart(2, '0')}.json`),
];
for (const path of required) {
  const file = new URL(path, root);
  if (!existsSync(file)) throw new Error(`Missing required pt-BR localization: ${path}`);
  const value = JSON.parse(readFileSync(file, 'utf8'));
  if (!value || (Array.isArray(value) && value.length === 0))
    throw new Error(`Empty localization: ${path}`);
}
const localizedPantheon = JSON.parse(
  readFileSync(new URL('pantheon.json', root), 'utf8'),
) as Array<{
  slug: string;
  domain: string | string[];
  personality: string;
  hymn: string;
  alt: string;
}>;
if (localizedPantheon.length !== canonicalPantheon.length)
  throw new Error(
    `PT-BR pantheon has ${localizedPantheon.length} entries; expected ${canonicalPantheon.length}.`,
  );
const canonicalSlugs = canonicalPantheon.map(({ slug }) => slug);
if (localizedPantheon.some((entry, index) => entry.slug !== canonicalSlugs[index]))
  throw new Error('PT-BR pantheon slugs or ordering differ from the English canon.');
for (const deity of localizedPantheon)
  if (!deity.domain || !deity.personality?.trim() || !deity.hymn?.trim() || !deity.alt?.trim())
    throw new Error(`Incomplete PT-BR pantheon localization: ${deity.slug}`);
console.log(`Translations valid: ${required.length} required pt-BR resources.`);
