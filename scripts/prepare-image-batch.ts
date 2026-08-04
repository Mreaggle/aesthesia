import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import pantheon from '../src/data/pantheon.json' with { type: 'json' };

const generated = new Set(['aesthesia', 'psyche', 'eros']);
const styleBible = readFileSync(new URL('../art/style-bible.md', import.meta.url), 'utf8');
const master = styleBible
  .match(/## Frozen master prompt\s+([\s\S]*?)\n\nUse this exact master/)?.[1]
  ?.trim();
if (!master) throw new Error('Frozen master prompt not found.');
const jobs = pantheon
  .filter(({ slug }) => !generated.has(slug))
  .map(({ slug }) => {
    const specific = readFileSync(
      new URL(`../art/prompts/deities/${slug}.md`, import.meta.url),
      'utf8',
    )
      .replace(/^---[\s\S]*?---\s*/, '')
      .replace('Use the frozen master prompt.', '')
      .trim();
    return JSON.stringify({
      prompt: `${master}\n\nDeity-specific scene:\n${specific}`,
      model: 'gpt-image-2',
      quality: 'medium',
      size: '1024x1280',
      output_format: 'png',
      n: 1,
      out: `${slug}.png`,
      use_case: 'stylized-concept',
      constraints: 'one image only; no text, watermark, or signature',
    });
  });
mkdirSync(new URL('../tmp/imagegen/', import.meta.url), { recursive: true });
writeFileSync(new URL('../tmp/imagegen/deities.jsonl', import.meta.url), `${jobs.join('\n')}\n`);
console.log(`Prepared ${jobs.length} one-image jobs.`);
