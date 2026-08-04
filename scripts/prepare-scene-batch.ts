import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import artworks from '../src/data/artworks.json' with { type: 'json' };

const styleBible = readFileSync(new URL('../art/style-bible.md', import.meta.url), 'utf8');
const master = styleBible
  .match(/## Frozen master prompt\s+([\s\S]*?)\n\nUse this exact master/)?.[1]
  ?.trim();
if (!master) throw new Error('Frozen master prompt not found.');
const jobs = artworks.scenes.map((scene) => {
  const promptPath = scene.prompt.replace('/art/prompts/', '../art/prompts/');
  const specific = readFileSync(new URL(promptPath, import.meta.url), 'utf8')
    .replace(/^---[\s\S]*?---\s*/, '')
    .replace('Use the frozen master prompt.', '')
    .trim();
  const landscape = ['pantheon-collective', 'messengers', 'inner-temple'].includes(scene.slug);
  return JSON.stringify({
    prompt: `${master}\n\nScene-specific composition:\n${specific}`,
    model: 'gpt-image-2',
    quality: 'medium',
    size: landscape ? '1536x1024' : '1024x1280',
    output_format: 'png',
    n: 1,
    out: `${scene.slug}.png`,
    use_case: 'stylized-concept',
    constraints: 'one image only; no text, watermark, or signature',
  });
});
mkdirSync(new URL('../tmp/imagegen/', import.meta.url), { recursive: true });
writeFileSync(new URL('../tmp/imagegen/scenes.jsonl', import.meta.url), `${jobs.join('\n')}\n`);
console.log(`Prepared ${jobs.length} one-image scene jobs.`);
