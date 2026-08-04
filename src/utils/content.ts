export interface Deity {
  slug: string;
  name: string;
  pronunciation: string;
  epithets: string[];
  domain: string | string[];
  personality: string;
  behavior: string;
  virtues: string[];
  dangers: string[];
  appearance: string;
  vestments: string;
  posture: string;
  expression: string;
  symbols: string[];
  ritualObject: string;
  sacredAnimal: string;
  plant: string;
  colors: string[];
  element: string;
  family: string[];
  allies: string[];
  rivals: string[];
  bodilyManifestations: string[];
  socialManifestations: string[];
  hymn: string;
  invocation: string;
  principalMyth: string;
  primaryMyth?: string;
  books: string[];
  visualDescription: string;
  related: string[];
  chorus?: string;
  image?: string;
  alt?: string;
}

export interface Relationship {
  source: string;
  target: string;
  type: string;
  description?: string;
}

export const slugify = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export function stripFrontmatter(source: string) {
  return source.replace(/^---\n[\s\S]*?\n---\n?/, '');
}

export function frontmatterValue(source: string, key: string, fallback = '') {
  const match = source.match(new RegExp(`^${key}:\\s*["']?(.+?)["']?\\s*$`, 'm'));
  return match?.[1] ?? fallback;
}

export const domainText = (domain: string | string[]) =>
  Array.isArray(domain) ? domain.join(', ') : domain;
