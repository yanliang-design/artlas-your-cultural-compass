import artwork1 from '@/assets/artwork-1.jpg';
import artwork2 from '@/assets/artwork-2.jpg';
import artwork3 from '@/assets/artwork-3.jpg';
import artwork4 from '@/assets/artwork-4.jpg';
import artwork5 from '@/assets/artwork-5.jpg';
import artwork6 from '@/assets/artwork-6.jpg';

export interface Artwork {
  id: string;
  title: string;
  artist: string;
  year: string;
  museum: string;
  museumAddress: string;
  image: string;
  tags: string[];
  description: string;
  whyAppeared: string;
  mode: 'precise' | 'balanced' | 'stretch';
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

export const allArtworks: Artwork[] = [
  {
    id: '1', title: 'Morning Light on Water', artist: 'Claude Monet',
    year: '1906', museum: 'The Metropolitan Museum of Art',
    museumAddress: '1000 5th Ave, New York',
    image: artwork1, tags: ['Impressionism', 'Nature', 'Peaceful'],
    description: 'A luminous study of light dancing across water lilies in the early morning, capturing the fleeting beauty of nature.',
    whyAppeared: "You're drawn to peaceful moments — Monet's water scenes are visual serenity at its finest.",
    mode: 'precise',
  },
  {
    id: '2', title: 'Portrait of a Young Reader', artist: 'Johannes Vermeer',
    year: '1657', museum: 'The Metropolitan Museum of Art',
    museumAddress: '1000 5th Ave, New York',
    image: artwork2, tags: ['Dutch Golden Age', 'Contemplative', 'Light'],
    description: "An intimate scene of a young woman absorbed in a letter, bathed in Vermeer's signature golden light.",
    whyAppeared: "Your interest in quiet, powerful moments aligns perfectly with Vermeer's intimate portraits.",
    mode: 'precise',
  },
  {
    id: '3', title: 'Eternal Spring', artist: 'Auguste Rodin',
    year: '1884', museum: 'The Metropolitan Museum of Art',
    museumAddress: '1000 5th Ave, New York',
    image: artwork3, tags: ['Sculpture', 'Romantic', 'Classical'],
    description: 'Two intertwined figures captured in a moment of tender embrace, carved from a single block of marble.',
    whyAppeared: "You mentioned romance and beauty — Rodin's sculptural poetry is the physical embodiment of both.",
    mode: 'precise',
  },
  {
    id: '4', title: 'Whispered Colors', artist: 'Helen Frankenthaler',
    year: '1963', museum: 'The Metropolitan Museum of Art',
    museumAddress: '1000 5th Ave, New York',
    image: artwork1, tags: ['Color Field', 'Dreamy', 'Abstract'],
    description: 'Layers of translucent color soaked directly into raw canvas, creating an ethereal landscape of pure emotion.',
    whyAppeared: "You're looking for something beautiful but not obvious — Frankenthaler's technique feels like painted air.",
    mode: 'precise',
  },
  {
    id: '5', title: 'Composition in Red and Blue', artist: 'Piet Mondrian',
    year: '1930', museum: 'Museum of Modern Art',
    museumAddress: '11 W 53rd St, New York',
    image: artwork4, tags: ['Abstract', 'Geometric', 'Bold'],
    description: 'A perfectly balanced arrangement of primary colors and black lines that revolutionized how we see simplicity.',
    whyAppeared: "Your taste for something bold and clean connects to Mondrian's radical simplicity.",
    mode: 'balanced',
  },
  {
    id: '6', title: 'Steel Horizon', artist: 'Richard Serra',
    year: '1999', museum: 'Museum of Modern Art',
    museumAddress: '11 W 53rd St, New York',
    image: artwork5, tags: ['Sculpture', 'Contemporary', 'Intense'],
    description: 'Massive curved steel walls that reshape the space around them, making you feel the weight of architecture itself.',
    whyAppeared: "This stretches your comfort zone — Serra's installations are about feeling space, not just seeing art.",
    mode: 'balanced',
  },
  {
    id: '7', title: "The Dreamer's Garden", artist: 'Marc Chagall',
    year: '1962', museum: 'Museum of Modern Art',
    museumAddress: '11 W 53rd St, New York',
    image: artwork6, tags: ['Surrealism', 'Dreamy', 'Joyful'],
    description: 'Floating figures, vibrant flowers, and impossible architecture merge in a dreamscape of pure imagination.',
    whyAppeared: "Your dreamy, playful sensibility matches Chagall's whimsical world perfectly.",
    mode: 'balanced',
  },
  {
    id: '8', title: 'Urban Fragments', artist: 'Jean-Michel Basquiat',
    year: '1982', museum: 'Museum of Modern Art',
    museumAddress: '11 W 53rd St, New York',
    image: artwork2, tags: ['Neo-Expressionism', 'Energetic', 'Street Art'],
    description: 'Raw, explosive canvases mixing graffiti, anatomy, and poetry into a visual language that rewrote the rules.',
    whyAppeared: "You said energetic — Basquiat's work is pure creative adrenaline, impossible to look away from.",
    mode: 'balanced',
  },
  {
    id: '9', title: 'Sacred Geometry', artist: 'Hilma af Klint',
    year: '1907', museum: 'Solomon R. Guggenheim Museum',
    museumAddress: '1071 5th Ave, New York',
    image: artwork4, tags: ['Abstract', 'Spirituality', 'Pioneering'],
    description: 'Mystical, large-scale paintings created decades before abstract art was "invented," channeling spiritual dimensions.',
    whyAppeared: "You mentioned spirituality — af Klint was painting the invisible before anyone else dared to.",
    mode: 'stretch',
  },
  {
    id: '10', title: 'The Watcher', artist: 'Alberto Giacometti',
    year: '1960', museum: 'Solomon R. Guggenheim Museum',
    museumAddress: '1071 5th Ave, New York',
    image: artwork5, tags: ['Sculpture', 'Existential', 'Melancholic'],
    description: 'A tall, impossibly thin bronze figure standing alone — a meditation on human isolation and resilience.',
    whyAppeared: "This one challenges you — Giacometti's figures ask what it means to truly be present.",
    mode: 'stretch',
  },
  {
    id: '11', title: 'Figures in Motion', artist: 'Alexander Calder',
    year: '1958', museum: 'Whitney Museum of American Art',
    museumAddress: '99 Gansevoort St, New York',
    image: artwork6, tags: ['Kinetic Art', 'Playful', 'Sculpture'],
    description: 'Colorful metal shapes suspended in air, turning and dancing with every breeze — art that literally moves.',
    whyAppeared: "Your playful side will love this — Calder made sculpture as joyful as a circus.",
    mode: 'stretch',
  },
  {
    id: '12', title: 'The Night Procession', artist: 'Kara Walker',
    year: '2005', museum: 'Whitney Museum of American Art',
    museumAddress: '99 Gansevoort St, New York',
    image: artwork3, tags: ['Contemporary', 'Provocative', 'Narrative'],
    description: 'Dramatic silhouette installations that confront history through shadow, storytelling, and unflinching beauty.',
    whyAppeared: "This will push your boundaries — Walker's work is powerful, narrative art that stays with you.",
    mode: 'stretch',
  },
];

export const modeDescriptions = {
  precise: {
    title: 'Precise',
    emoji: '🎯',
    description: 'Works that closely match your taste — familiar territory, beautifully curated.',
    whyCard: "We picked these because they align most closely with the words and feelings you shared. Think of it as your art comfort zone, but elevated.",
  },
  balanced: {
    title: 'Balanced',
    emoji: '⚖️',
    description: 'A mix of familiar and surprising. These honor your taste while introducing delightful detours.',
    whyCard: "These blend what you love with gentle surprises. Some will feel like old friends, others like exciting strangers at a dinner party.",
  },
  stretch: {
    title: 'Stretch',
    emoji: '🚀',
    description: 'Works that challenge and expand your horizons — the beautiful risks.',
    whyCard: "These are curated provocations. They push beyond your stated preferences because sometimes the most memorable art is the kind you didn't know you needed.",
  },
};
