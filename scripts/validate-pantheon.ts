import { readFileSync } from 'node:fs';
import { z } from 'zod';

const deitySchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  pronunciation: z.string().min(1),
  epithets: z.array(z.string()).min(1),
  domain: z.union([z.string().min(1), z.array(z.string()).min(1)]),
  personality: z.string().min(1),
  behavior: z.string().min(1),
  virtues: z.array(z.string()).min(1),
  dangers: z.array(z.string()).min(1),
  appearance: z.string().min(1),
  vestments: z.string().min(1),
  posture: z.string().min(1),
  expression: z.string().min(1),
  symbols: z.array(z.string()).min(1),
  ritualObject: z.string().min(1),
  sacredAnimal: z.string().min(1),
  plant: z.string().min(1),
  colors: z.array(z.string()).min(1),
  element: z.string().min(1),
  family: z.array(z.string()).min(1),
  allies: z.array(z.string()),
  rivals: z.array(z.string()),
  bodilyManifestations: z.array(z.string()).min(1),
  socialManifestations: z.array(z.string()).min(1),
  hymn: z.string().min(1),
  invocation: z.string().min(1),
  primaryMyth: z.string().min(1),
  books: z.array(z.string()).min(1),
  visualDescription: z.string().min(1),
  related: z.array(z.string()),
  image: z.string().min(1),
  alt: z.string().min(12),
});

const pantheon = z
  .array(deitySchema)
  .min(61)
  .parse(JSON.parse(readFileSync(new URL('../src/data/pantheon.json', import.meta.url), 'utf8')));
const slugs = pantheon.map((entry) => entry.slug);
if (new Set(slugs).size !== slugs.length) throw new Error('Duplicate deity slugs found.');
if (pantheon.find((entry) => entry.slug === 'anthrax')?.name !== 'Anthrax')
  throw new Error('The carbon Foundation must use the canonical name and slug Anthrax.');
const missingRelated = pantheon.flatMap((entry) =>
  entry.related.filter((slug) => !slugs.includes(slug)),
);
if (missingRelated.length)
  throw new Error(`Broken related deity links: ${missingRelated.join(', ')}`);
console.log(`Pantheon valid: ${pantheon.length} complete entities.`);
