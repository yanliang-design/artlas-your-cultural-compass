import { allArtworks, museums } from '@/data/mockData';
import type { Artwork, Museum } from '@/data/mockData';

/** Normalize a city string for comparison */
export const normalizeCity = (city: string): string =>
  city.trim().toLowerCase().replace(/[.,]/g, '');

/** City alias map for common variations */
const cityAliases: Record<string, string> = {
  'nyc': 'new york',
  'ny': 'new york',
  'dc': 'washington',
  'washington dc': 'washington',
  'washington d.c.': 'washington',
  'washington, d.c.': 'washington',
};

/** Resolve a user-typed city to a normalized canonical form */
export const resolveCity = (input: string): string => {
  const norm = normalizeCity(input);
  return cityAliases[norm] || norm;
};

/** Get all unique cities from museums data */
export const getAvailableCities = (): string[] => {
  const citySet = new Set<string>();
  museums.forEach(m => {
    if (m.city) citySet.add(m.city);
  });
  return Array.from(citySet).sort();
};

/** Filter museums by city */
export const getMuseumsByCity = (city: string): Museum[] => {
  const resolved = resolveCity(city);
  return museums.filter(m => normalizeCity(m.city) === resolved);
};

/** Filter artworks by city (through museum relationship) */
export const getArtworksByCity = (city: string): Artwork[] => {
  const museumIds = new Set(getMuseumsByCity(city).map(m => m.id));
  return allArtworks.filter(a => museumIds.has(a.museumId));
};

/** More works at the same venue, without repeating the visible gallery. */
export const getAdditionalMuseumArtworks = (
  artworks: Artwork[],
  selected: Artwork,
  visibleMode: Artwork['mode'],
): Artwork[] =>
  artworks.filter(a =>
    a.museumId === selected.museumId && a.id !== selected.id && a.mode !== visibleMode
  ).slice(0, 4);

/** Debug helper — logs filter results in dev mode */
export const debugLocationFilter = (city: string) => {
  if (import.meta.env.DEV) {
    const ms = getMuseumsByCity(city);
    const arts = getArtworksByCity(city);
    console.log(`[Location Filter] city="${city}" → ${ms.length} museums, ${arts.length} artworks`);
  }
};
