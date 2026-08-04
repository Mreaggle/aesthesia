import { existsSync, readFileSync } from 'node:fs';
const root = new URL('../translations/pt-BR/', import.meta.url);
const required = [
  'interface.json',
  'glossary.json',
  'institutional.json',
  'foundations.json',
  ...Array.from({ length: 5 }, (_, i) => `summaries/book-${String(i + 1).padStart(2, '0')}.json`),
];
for (const path of required) {
  const file = new URL(path, root);
  if (!existsSync(file)) throw new Error(`Missing required pt-BR localization: ${path}`);
  const value = JSON.parse(readFileSync(file, 'utf8'));
  if (!value || (Array.isArray(value) && value.length === 0))
    throw new Error(`Empty localization: ${path}`);
}
console.log(`Translations valid: ${required.length} required pt-BR resources.`);
