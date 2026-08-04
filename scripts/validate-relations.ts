import { readFileSync } from 'node:fs';
import { z } from 'zod';

const allowed = [
  'parent',
  'child',
  'sibling',
  'lover',
  'ally',
  'rival',
  'mirror',
  'transforms_into',
  'moderates',
  'awakens',
  'accompanies',
] as const;
const pantheon = JSON.parse(
  readFileSync(new URL('../src/data/pantheon.json', import.meta.url), 'utf8'),
) as Array<{ slug: string }>;
const relations = z
  .array(
    z.object({
      source: z.string().min(1),
      target: z.string().min(1),
      type: z.enum(allowed),
      note: z.string().min(1),
    }),
  )
  .parse(
    JSON.parse(readFileSync(new URL('../src/data/relationships.json', import.meta.url), 'utf8')),
  );
const slugs = new Set(pantheon.map((entry) => entry.slug));
for (const relation of relations) {
  if (!slugs.has(relation.source) || !slugs.has(relation.target)) {
    throw new Error(`Broken relationship: ${relation.source} ${relation.type} ${relation.target}`);
  }
}
console.log(`Relationships valid: ${relations.length} typed edges.`);
