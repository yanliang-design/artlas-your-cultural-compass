import { describe, expect, it } from 'vitest';
import { allArtworks } from '@/data/mockData';
import { getAdditionalMuseumArtworks, getArtworksByCity } from '@/lib/locationFilter';

describe('artwork catalogue', () => {
  it('contains one record for each artwork ID', () => {
    expect(new Set(allArtworks.map(a => a.id)).size).toBe(allArtworks.length);
  });

  it('keeps the São Paulo collection in São Paulo, not Seoul', () => {
    const saoPaulo = getArtworksByCity('São Paulo');
    const seoul = getArtworksByCity('Seoul');
    for (let i = 1; i <= 10; i++) {
      const id = `A24${String(i).padStart(2, '0')}`;
      const original = saoPaulo.find(a => a.id === id);
      expect(original).toBeDefined();
      expect(seoul.some(a => a.description === original?.description)).toBe(false);
    }
  });

  it('shows additional works without repeating the main gallery', () => {
    const selected = allArtworks[0];
    const nearby = getAdditionalMuseumArtworks(allArtworks, selected, selected.mode);
    expect(nearby.length).toBeGreaterThan(0);
    expect(nearby.length).toBeLessThanOrEqual(4);
    for (const artwork of nearby) {
      expect(artwork.museumId).toBe(selected.museumId);
      expect(artwork.mode).not.toBe(selected.mode);
      expect(artwork.id).not.toBe(selected.id);
    }
  });
});
