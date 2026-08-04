import { describe, expect, it } from 'vitest';
import pantheon from '../src/data/pantheon.json';
import relationships from '../src/data/relationships.json';
import artworks from '../src/data/artworks.json';

describe('canonical data', () => {
  it('keeps every deity complete and iconographic', () => {
    expect(pantheon.length).toBeGreaterThanOrEqual(61);
    for (const deity of pantheon) {
      expect(deity.domain).toBeTruthy();
      expect(deity.symbols.length).toBeGreaterThan(0);
      expect(deity.visualDescription).toBeTruthy();
      expect(deity.alt).toBeTruthy();
    }
  });
  it('keeps every relationship endpoint valid', () => {
    const slugs = new Set(pantheon.map((deity) => deity.slug));
    for (const relation of relationships) {
      expect(slugs.has(relation.source)).toBe(true);
      expect(slugs.has(relation.target)).toBe(true);
    }
  });
  it('pairs every portrait with alt text', () => {
    expect(artworks.portraits).toHaveLength(pantheon.length);
    expect(artworks.portraits.every((art) => art.alt.length > 10)).toBe(true);
  });
});
