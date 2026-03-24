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
  museumFloor?: string;
  image: string;
  tags: string[];
  description: string;
  whyAppeared: string;
  mode: 'precise' | 'balanced' | 'stretch';
  viewingTime?: string;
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
  // === PRECISE (10+) ===
  {
    id: '1', title: 'Morning Light on Water', artist: 'Claude Monet',
    year: '1906', museum: 'The Metropolitan Museum of Art',
    museumAddress: '1000 5th Ave, New York', museumFloor: 'Gallery 819, 2nd Floor',
    image: artwork1, tags: ['Impressionism', 'Nature', 'Peaceful'],
    description: 'A luminous study of light dancing across water lilies in the early morning, capturing the fleeting beauty of nature.',
    whyAppeared: "You're drawn to peaceful moments — Monet's water scenes are visual serenity at its finest.",
    mode: 'precise', viewingTime: '15 min',
  },
  {
    id: '2', title: 'Portrait of a Young Reader', artist: 'Johannes Vermeer',
    year: '1657', museum: 'The Metropolitan Museum of Art',
    museumAddress: '1000 5th Ave, New York', museumFloor: 'Gallery 632, 2nd Floor',
    image: artwork2, tags: ['Dutch Golden Age', 'Contemplative', 'Light'],
    description: "An intimate scene of a young woman absorbed in a letter, bathed in Vermeer's signature golden light.",
    whyAppeared: "Your interest in quiet, powerful moments aligns perfectly with Vermeer's intimate portraits.",
    mode: 'precise', viewingTime: '10 min',
  },
  {
    id: '3', title: 'Eternal Spring', artist: 'Auguste Rodin',
    year: '1884', museum: 'The Metropolitan Museum of Art',
    museumAddress: '1000 5th Ave, New York', museumFloor: 'Gallery 800, 1st Floor',
    image: artwork3, tags: ['Sculpture', 'Romantic', 'Classical'],
    description: 'Two intertwined figures captured in a moment of tender embrace, carved from a single block of marble.',
    whyAppeared: "You mentioned romance and beauty — Rodin's sculptural poetry is the physical embodiment of both.",
    mode: 'precise', viewingTime: '10 min',
  },
  {
    id: '4', title: 'Whispered Colors', artist: 'Helen Frankenthaler',
    year: '1963', museum: 'The Metropolitan Museum of Art',
    museumAddress: '1000 5th Ave, New York', museumFloor: 'Gallery 921, Mezzanine',
    image: artwork1, tags: ['Color Field', 'Dreamy', 'Abstract'],
    description: 'Layers of translucent color soaked directly into raw canvas, creating an ethereal landscape of pure emotion.',
    whyAppeared: "You're looking for something beautiful but not obvious — Frankenthaler's technique feels like painted air.",
    mode: 'precise', viewingTime: '8 min',
  },
  {
    id: 'p5', title: 'The Japanese Footbridge', artist: 'Claude Monet',
    year: '1899', museum: 'The Metropolitan Museum of Art',
    museumAddress: '1000 5th Ave, New York', museumFloor: 'Gallery 819, 2nd Floor',
    image: artwork6, tags: ['Impressionism', 'Nature', 'Serene'],
    description: 'Monet\'s iconic green bridge arching over his beloved lily pond at Giverny, a painting that feels like stepping into a garden.',
    whyAppeared: "Your love of peaceful, nature-filled scenes makes this Giverny masterpiece a perfect match.",
    mode: 'precise', viewingTime: '12 min',
  },
  {
    id: 'p6', title: 'The Dance Class', artist: 'Edgar Degas',
    year: '1874', museum: 'The Metropolitan Museum of Art',
    museumAddress: '1000 5th Ave, New York', museumFloor: 'Gallery 815, 2nd Floor',
    image: artwork2, tags: ['Impressionism', 'Movement', 'Elegant'],
    description: 'Young ballet dancers practice under the watchful eye of their instructor in this masterful study of movement and light.',
    whyAppeared: "Your appreciation for grace and beauty connects to Degas's obsession with capturing the elegance of dance.",
    mode: 'precise', viewingTime: '10 min',
  },
  {
    id: 'p7', title: 'Woman with a Parasol', artist: 'Claude Monet',
    year: '1875', museum: 'The Metropolitan Museum of Art',
    museumAddress: '1000 5th Ave, New York', museumFloor: 'Gallery 818, 2nd Floor',
    image: artwork3, tags: ['Impressionism', 'Light', 'Romantic'],
    description: 'A sun-drenched figure stands on a grassy hill, parasol in hand, as wind and light swirl around her in a perfect summer moment.',
    whyAppeared: "This painting captures exactly the warm, romantic lightness your preferences suggest.",
    mode: 'precise', viewingTime: '8 min',
  },
  {
    id: 'p8', title: 'Starry Night Over the Rhône', artist: 'Vincent van Gogh',
    year: '1888', museum: 'Museum of Modern Art',
    museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 5, Floor 5',
    image: artwork4, tags: ['Post-Impressionism', 'Night', 'Dreamy'],
    description: 'A shimmering nocturnal scene where gaslight reflections on the Rhône create a mirror of the star-filled sky above.',
    whyAppeared: "Your dreamy, contemplative mood pairs beautifully with Van Gogh's night visions.",
    mode: 'precise', viewingTime: '15 min',
  },
  {
    id: 'p9', title: 'The Luncheon on the Grass', artist: 'Édouard Manet',
    year: '1863', museum: 'Museum of Modern Art',
    museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 4, Floor 5',
    image: artwork5, tags: ['Realism', 'Bold', 'Nature'],
    description: 'A provocative picnic scene that scandalized Paris and launched modern art — boldness wrapped in classical composition.',
    whyAppeared: "You appreciate art that is beautiful yet daring — Manet redefined what painting could be.",
    mode: 'precise', viewingTime: '12 min',
  },
  {
    id: 'p10', title: 'In the Conservatory', artist: 'Édouard Manet',
    year: '1879', museum: 'The Metropolitan Museum of Art',
    museumAddress: '1000 5th Ave, New York', museumFloor: 'Gallery 810, 2nd Floor',
    image: artwork6, tags: ['Impressionism', 'Romantic', 'Light'],
    description: 'A fashionable couple pauses in a lush greenhouse, captured with Manet\'s brilliant brushwork and quiet tension.',
    whyAppeared: "Your taste for intimate, sunlit moments resonates with this beautifully composed scene.",
    mode: 'precise', viewingTime: '8 min',
  },

  // === BALANCED (10+) ===
  {
    id: '5', title: 'Composition in Red and Blue', artist: 'Piet Mondrian',
    year: '1930', museum: 'Museum of Modern Art',
    museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 3, Floor 4',
    image: artwork4, tags: ['Abstract', 'Geometric', 'Bold'],
    description: 'A perfectly balanced arrangement of primary colors and black lines that revolutionized how we see simplicity.',
    whyAppeared: "Your taste for something bold and clean connects to Mondrian's radical simplicity.",
    mode: 'balanced', viewingTime: '8 min',
  },
  {
    id: '6', title: 'Steel Horizon', artist: 'Richard Serra',
    year: '1999', museum: 'Museum of Modern Art',
    museumAddress: '11 W 53rd St, New York', museumFloor: 'Sculpture Garden',
    image: artwork5, tags: ['Sculpture', 'Contemporary', 'Intense'],
    description: 'Massive curved steel walls that reshape the space around them, making you feel the weight of architecture itself.',
    whyAppeared: "This stretches your comfort zone — Serra's installations are about feeling space, not just seeing art.",
    mode: 'balanced', viewingTime: '15 min',
  },
  {
    id: '7', title: "The Dreamer's Garden", artist: 'Marc Chagall',
    year: '1962', museum: 'Museum of Modern Art',
    museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 2, Floor 5',
    image: artwork6, tags: ['Surrealism', 'Dreamy', 'Joyful'],
    description: 'Floating figures, vibrant flowers, and impossible architecture merge in a dreamscape of pure imagination.',
    whyAppeared: "Your dreamy, playful sensibility matches Chagall's whimsical world perfectly.",
    mode: 'balanced', viewingTime: '10 min',
  },
  {
    id: '8', title: 'Urban Fragments', artist: 'Jean-Michel Basquiat',
    year: '1982', museum: 'Museum of Modern Art',
    museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 6, Floor 4',
    image: artwork2, tags: ['Neo-Expressionism', 'Energetic', 'Street Art'],
    description: 'Raw, explosive canvases mixing graffiti, anatomy, and poetry into a visual language that rewrote the rules.',
    whyAppeared: "You said energetic — Basquiat's work is pure creative adrenaline, impossible to look away from.",
    mode: 'balanced', viewingTime: '12 min',
  },
  {
    id: 'b5', title: 'The Persistence of Memory', artist: 'Salvador Dalí',
    year: '1931', museum: 'Museum of Modern Art',
    museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 5, Floor 5',
    image: artwork1, tags: ['Surrealism', 'Dreamy', 'Iconic'],
    description: 'Soft melting watches draped over a barren landscape — time itself dissolving in the heat of the subconscious.',
    whyAppeared: "Your dreamy preferences connect to Dalí's exploration of time, memory, and the unconscious mind.",
    mode: 'balanced', viewingTime: '10 min',
  },
  {
    id: 'b6', title: 'Campbell\'s Soup Cans', artist: 'Andy Warhol',
    year: '1962', museum: 'Museum of Modern Art',
    museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 4, Floor 4',
    image: artwork3, tags: ['Pop Art', 'Bold', 'Iconic'],
    description: 'Thirty-two canvases of soup cans that turned everyday objects into art and questioned what "high culture" really means.',
    whyAppeared: "You appreciate art that is playful yet provocative — Warhol challenged the art world with grocery store items.",
    mode: 'balanced', viewingTime: '8 min',
  },
  {
    id: 'b7', title: 'Broadway Boogie Woogie', artist: 'Piet Mondrian',
    year: '1943', museum: 'Museum of Modern Art',
    museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 3, Floor 4',
    image: artwork4, tags: ['Abstract', 'Energetic', 'Jazz'],
    description: 'A vibrating grid of yellow, red, and blue that translates the rhythm of New York jazz into pure visual energy.',
    whyAppeared: "Your love of energy and rhythm connects to Mondrian's final masterpiece — visual jazz.",
    mode: 'balanced', viewingTime: '10 min',
  },
  {
    id: 'b8', title: 'Les Demoiselles d\'Avignon', artist: 'Pablo Picasso',
    year: '1907', museum: 'Museum of Modern Art',
    museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 2, Floor 5',
    image: artwork5, tags: ['Cubism', 'Provocative', 'Groundbreaking'],
    description: 'Five angular figures that shattered classical beauty and birthed an entirely new way of seeing the human form.',
    whyAppeared: "This connects your interest in bold art with the moment that changed art history forever.",
    mode: 'balanced', viewingTime: '15 min',
  },
  {
    id: 'b9', title: 'The Sleeping Gypsy', artist: 'Henri Rousseau',
    year: '1897', museum: 'Museum of Modern Art',
    museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 1, Floor 5',
    image: artwork6, tags: ['Naïve Art', 'Mysterious', 'Dreamy'],
    description: 'A sleeping figure lies in a moonlit desert as a lion gently approaches — a scene caught between dream and reality.',
    whyAppeared: "Your taste for mystery and dreaminess matches this hypnotic vision of the nocturnal unknown.",
    mode: 'balanced', viewingTime: '10 min',
  },
  {
    id: 'b10', title: 'Number 1A', artist: 'Jackson Pollock',
    year: '1948', museum: 'Museum of Modern Art',
    museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 7, Floor 4',
    image: artwork1, tags: ['Abstract Expressionism', 'Intense', 'Energetic'],
    description: 'A massive web of dripped and splattered paint that captures pure creative energy — chaos made into visual music.',
    whyAppeared: "Your energy-seeking preferences connect to Pollock's revolutionary approach to painting as physical act.",
    mode: 'balanced', viewingTime: '12 min',
  },

  // === STRETCH (10+) ===
  {
    id: '9', title: 'Sacred Geometry', artist: 'Hilma af Klint',
    year: '1907', museum: 'Solomon R. Guggenheim Museum',
    museumAddress: '1071 5th Ave, New York', museumFloor: 'Rotunda Level 4',
    image: artwork4, tags: ['Abstract', 'Spirituality', 'Pioneering'],
    description: 'Mystical, large-scale paintings created decades before abstract art was "invented," channeling spiritual dimensions.',
    whyAppeared: "You mentioned spirituality — af Klint was painting the invisible before anyone else dared to.",
    mode: 'stretch', viewingTime: '15 min',
  },
  {
    id: '10', title: 'The Watcher', artist: 'Alberto Giacometti',
    year: '1960', museum: 'Solomon R. Guggenheim Museum',
    museumAddress: '1071 5th Ave, New York', museumFloor: 'Rotunda Level 2',
    image: artwork5, tags: ['Sculpture', 'Existential', 'Melancholic'],
    description: 'A tall, impossibly thin bronze figure standing alone — a meditation on human isolation and resilience.',
    whyAppeared: "This one challenges you — Giacometti's figures ask what it means to truly be present.",
    mode: 'stretch', viewingTime: '10 min',
  },
  {
    id: '11', title: 'Figures in Motion', artist: 'Alexander Calder',
    year: '1958', museum: 'Whitney Museum of American Art',
    museumAddress: '99 Gansevoort St, New York', museumFloor: 'Floor 6, Open Gallery',
    image: artwork6, tags: ['Kinetic Art', 'Playful', 'Sculpture'],
    description: 'Colorful metal shapes suspended in air, turning and dancing with every breeze — art that literally moves.',
    whyAppeared: "Your playful side will love this — Calder made sculpture as joyful as a circus.",
    mode: 'stretch', viewingTime: '10 min',
  },
  {
    id: '12', title: 'The Night Procession', artist: 'Kara Walker',
    year: '2005', museum: 'Whitney Museum of American Art',
    museumAddress: '99 Gansevoort St, New York', museumFloor: 'Floor 5',
    image: artwork3, tags: ['Contemporary', 'Provocative', 'Narrative'],
    description: 'Dramatic silhouette installations that confront history through shadow, storytelling, and unflinching beauty.',
    whyAppeared: "This will push your boundaries — Walker's work is powerful, narrative art that stays with you.",
    mode: 'stretch', viewingTime: '15 min',
  },
  {
    id: 's5', title: 'Untitled (Skull)', artist: 'Jean-Michel Basquiat',
    year: '1981', museum: 'Whitney Museum of American Art',
    museumAddress: '99 Gansevoort St, New York', museumFloor: 'Floor 3',
    image: artwork2, tags: ['Neo-Expressionism', 'Raw', 'Identity'],
    description: 'A visceral depiction of a skull that merges anatomy textbook precision with graffiti energy and cultural fury.',
    whyAppeared: "This pushes into raw territory — Basquiat's skulls are about identity, mortality, and creative power.",
    mode: 'stretch', viewingTime: '10 min',
  },
  {
    id: 's6', title: 'Rain Room', artist: 'Random International',
    year: '2012', museum: 'Museum of Modern Art',
    museumAddress: '11 W 53rd St, New York', museumFloor: 'Floor 1, Installation Space',
    image: artwork5, tags: ['Installation', 'Immersive', 'Technology'],
    description: 'Walk through a field of falling rain without getting wet — sensors detect your body and part the water around you.',
    whyAppeared: "This is nothing like your usual picks — an immersive experience that will change how you think about art.",
    mode: 'stretch', viewingTime: '20 min',
  },
  {
    id: 's7', title: 'The Weather Project', artist: 'Olafur Eliasson',
    year: '2003', museum: 'Solomon R. Guggenheim Museum',
    museumAddress: '1071 5th Ave, New York', museumFloor: 'Rotunda Ground Level',
    image: artwork1, tags: ['Installation', 'Immersive', 'Nature'],
    description: 'A massive artificial sun fills the space with golden light and mist, blurring the line between nature and art.',
    whyAppeared: "Your nature-loving side meets the cutting edge — Eliasson makes you feel weather, not just see it.",
    mode: 'stretch', viewingTime: '15 min',
  },
  {
    id: 's8', title: 'Infinity Mirrored Room', artist: 'Yayoi Kusama',
    year: '2013', museum: 'Whitney Museum of American Art',
    museumAddress: '99 Gansevoort St, New York', museumFloor: 'Floor 8',
    image: artwork4, tags: ['Installation', 'Dreamy', 'Infinite'],
    description: 'Step into an endless field of softly glowing lights reflected infinitely in all directions — the cosmos in a room.',
    whyAppeared: "Your dreamy tendencies deserve this cosmic expansion — Kusama makes infinity feel personal.",
    mode: 'stretch', viewingTime: '10 min',
  },
  {
    id: 's9', title: 'Marilyn Diptych', artist: 'Andy Warhol',
    year: '1962', museum: 'Solomon R. Guggenheim Museum',
    museumAddress: '1071 5th Ave, New York', museumFloor: 'Rotunda Level 3',
    image: artwork3, tags: ['Pop Art', 'Iconic', 'Repetition'],
    description: 'Fifty images of Marilyn Monroe fading from vivid color to ghostly gray — celebrity, mortality, and mass production.',
    whyAppeared: "This challenges your preferences — Warhol asks whether beauty can survive infinite reproduction.",
    mode: 'stretch', viewingTime: '10 min',
  },
  {
    id: 's10', title: 'Spiral Jetty (Documentation)', artist: 'Robert Smithson',
    year: '1970', museum: 'Solomon R. Guggenheim Museum',
    museumAddress: '1071 5th Ave, New York', museumFloor: 'Rotunda Level 5',
    image: artwork6, tags: ['Land Art', 'Nature', 'Monumental'],
    description: 'Photos and films of a massive spiral of basalt rock extending into Utah\'s Great Salt Lake — art as landscape, landscape as art.',
    whyAppeared: "This will surprise you — art that exists outdoors, shaped by time and water, not gallery walls.",
    mode: 'stretch', viewingTime: '12 min',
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
