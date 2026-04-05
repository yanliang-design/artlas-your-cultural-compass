import artworksData from '@/data/artworks.json';
import museumsData from '@/data/museums.json';

export interface Artwork {
  id: string;
  title: string;
  artist: string;
  year: string;
  museum: string;
  museumId: string;
  museumAddress: string;
  museumFloor?: string;
  image: string;
  tags: string[];
  description: string;
  whyAppeared: string;
  mode: 'precise' | 'balanced' | 'stretch';
  viewingTime?: string;
}

export interface Museum {
  id: string;
  name: string;
  country: string;
  city: string;
  lat: number | string;
  lng: number | string;
  founded: string;
  collectionSize: string;
  website: string;
  annualVisitors: string;
  category: string;
}

export interface RouteStop {
  museum: string;
  address: string;
  artworks: Artwork[];
  dwellTime: string;
}

export interface TransportStep {
  method: string;
  duration: string;
  description: string;
}

export interface SavedRoute {
  id: string;
  name: string;
  duration: string;
  city: string;
  stops: RouteStop[];
  transport: TransportStep[];
  createdAt: string;
}

export const feelings = [
  'Peaceful', 'Energetic', 'Mysterious', 'Romantic', 'Melancholic',
  'Joyful', 'Contemplative', 'Dramatic', 'Nostalgic', 'Provocative',
  'Serene', 'Intense', 'Dreamy', 'Bold', 'Tender',
];

export const themes = [
  'Nature', 'Love', 'Death', 'Religion', 'Mythology',
  'Identity', 'Power', 'Dreams', 'City Life', 'War',
  'Freedom', 'Spirituality', 'Solitude', 'Celebration', 'Memory',
];

export const types = [
  'Painting', 'Sculpture', 'Photography', 'Installation',
  'Drawing', 'Print', 'Mixed Media', 'Video Art',
  'Textile', 'Ceramic', 'Digital Art', 'Watercolor',
];

// Parse museums into a lookup map
export const museums: Museum[] = museumsData as Museum[];
const museumMap = new Map(museums.map(m => [m.id, m]));

// Mode assignment based on index distribution
const modes: Array<'precise' | 'balanced' | 'stretch'> = ['precise', 'balanced', 'stretch'];

// Context templates for whyAppeared
const whyTemplates: Record<string, string[]> = {
  precise: [
    "This closely matches the themes and feelings you described.",
    "Your preferences point directly to this work's style and mood.",
    "A natural fit for the aesthetic sensibility you've expressed.",
  ],
  balanced: [
    "This blends your taste with a gentle surprise.",
    "A bridge between what you love and something new to explore.",
    "Familiar enough to feel right, different enough to intrigue.",
  ],
  stretch: [
    "This pushes beyond your usual preferences — in the best way.",
    "A curated provocation designed to expand your horizons.",
    "The most memorable art is often the most unexpected.",
  ],
};

// Convert raw JSON artworks to internal Artwork interface
export const allArtworks: Artwork[] = (artworksData as any[]).map((a, i) => {
  const museum = museumMap.get(a.museumId);
  const mode = modes[i % 3];
  const templates = whyTemplates[mode];
  const tags = a.themes ? a.themes.split(',').map((t: string) => t.trim()).filter(Boolean) : [];

  return {
    id: a.id,
    title: a.name,
    artist: a.creator || 'Unknown',
    year: a.period || '',
    museum: a.museumName || museum?.name || 'Unknown Museum',
    museumId: a.museumId,
    museumAddress: museum ? `${museum.city}, ${museum.country}` : '',
    image: a.image || '/placeholder.svg',
    tags,
    description: a.description || '',
    whyAppeared: templates[i % templates.length],
    mode,
    viewingTime: `${8 + (i % 5) * 2} min`,
  };
});

// Helper: get artworks for a specific museum
export const getArtworksByMuseum = (museumId: string): Artwork[] =>
  allArtworks.filter(a => a.museumId === museumId);

export const modeDescriptions = {
  precise: {
    title: 'Precise',
    description: 'Works that closely match your taste.',
    whyCard: "These align most closely with the words and feelings you shared. Think of it as your art comfort zone, elevated.",
  },
  balanced: {
    title: 'Balanced',
    description: 'A mix of familiar and surprising.',
    whyCard: "These blend what you love with gentle surprises. Some feel like old friends, others like exciting strangers.",
  },
  stretch: {
    title: 'Stretch',
    description: 'Works that challenge and expand your horizons.',
    whyCard: "Curated provocations. They push beyond your stated preferences because the most memorable art is often unexpected.",
  },
};
