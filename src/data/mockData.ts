import artwork1 from '@/assets/artwork-1.jpg';
import artwork2 from '@/assets/artwork-2.jpg';
import artwork3 from '@/assets/artwork-3.jpg';
import artwork4 from '@/assets/artwork-4.jpg';
import artwork5 from '@/assets/artwork-5.jpg';
import artwork6 from '@/assets/artwork-6.jpg';
import externalArtworksData from '@/data/externalArtworks.json';
import museumsData from '@/data/museums.json';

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

const img = [artwork1, artwork2, artwork3, artwork4, artwork5, artwork6];

export const allArtworks: Artwork[] = [
  // === PRECISE (12) ===
  { id: '1', title: 'Morning Light on Water', artist: 'Claude Monet', year: '1906', museum: 'The Metropolitan Museum of Art', museumAddress: '1000 5th Ave, New York', museumFloor: 'Gallery 819, 2nd Floor', image: img[0], tags: ['Impressionism', 'Nature', 'Peaceful'], description: 'A luminous study of light dancing across water lilies in the early morning.', whyAppeared: "You're drawn to peaceful moments — Monet's water scenes are visual serenity at its finest.", mode: 'precise', viewingTime: '15 min' },
  { id: '2', title: 'Portrait of a Young Reader', artist: 'Johannes Vermeer', year: '1657', museum: 'The Metropolitan Museum of Art', museumAddress: '1000 5th Ave, New York', museumFloor: 'Gallery 632, 2nd Floor', image: img[1], tags: ['Dutch Golden Age', 'Contemplative', 'Light'], description: "An intimate scene of a young woman absorbed in a letter, bathed in golden light.", whyAppeared: "Your interest in quiet, powerful moments aligns perfectly with Vermeer's intimate portraits.", mode: 'precise', viewingTime: '10 min' },
  { id: '3', title: 'Eternal Spring', artist: 'Auguste Rodin', year: '1884', museum: 'The Metropolitan Museum of Art', museumAddress: '1000 5th Ave, New York', museumFloor: 'Gallery 800, 1st Floor', image: img[2], tags: ['Sculpture', 'Romantic', 'Classical'], description: 'Two intertwined figures captured in a moment of tender embrace.', whyAppeared: "You mentioned romance and beauty — Rodin's sculptural poetry embodies both.", mode: 'precise', viewingTime: '10 min' },
  { id: '4', title: 'Whispered Colors', artist: 'Helen Frankenthaler', year: '1963', museum: 'The Metropolitan Museum of Art', museumAddress: '1000 5th Ave, New York', museumFloor: 'Gallery 921, Mezzanine', image: img[0], tags: ['Color Field', 'Dreamy', 'Abstract'], description: 'Layers of translucent color soaked directly into raw canvas, creating an ethereal landscape.', whyAppeared: "You're looking for something beautiful but not obvious — Frankenthaler's technique feels like painted air.", mode: 'precise', viewingTime: '8 min' },
  { id: 'p5', title: 'The Japanese Footbridge', artist: 'Claude Monet', year: '1899', museum: 'The Metropolitan Museum of Art', museumAddress: '1000 5th Ave, New York', museumFloor: 'Gallery 819, 2nd Floor', image: img[5], tags: ['Impressionism', 'Nature', 'Serene'], description: "Monet's iconic green bridge arching over his beloved lily pond at Giverny.", whyAppeared: "Your love of peaceful, nature-filled scenes makes this Giverny masterpiece a perfect match.", mode: 'precise', viewingTime: '12 min' },
  { id: 'p6', title: 'The Dance Class', artist: 'Edgar Degas', year: '1874', museum: 'The Metropolitan Museum of Art', museumAddress: '1000 5th Ave, New York', museumFloor: 'Gallery 815, 2nd Floor', image: img[1], tags: ['Impressionism', 'Movement', 'Elegant'], description: 'Young ballet dancers practice under the watchful eye of their instructor.', whyAppeared: "Your appreciation for grace and beauty connects to Degas's obsession with capturing elegance.", mode: 'precise', viewingTime: '10 min' },
  { id: 'p7', title: 'Woman with a Parasol', artist: 'Claude Monet', year: '1875', museum: 'The Metropolitan Museum of Art', museumAddress: '1000 5th Ave, New York', museumFloor: 'Gallery 818, 2nd Floor', image: img[2], tags: ['Impressionism', 'Light', 'Romantic'], description: 'A sun-drenched figure stands on a grassy hill, parasol in hand.', whyAppeared: "This painting captures exactly the warm, romantic lightness your preferences suggest.", mode: 'precise', viewingTime: '8 min' },
  { id: 'p8', title: 'Starry Night Over the Rhône', artist: 'Vincent van Gogh', year: '1888', museum: 'Museum of Modern Art', museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 5, Floor 5', image: img[3], tags: ['Post-Impressionism', 'Night', 'Dreamy'], description: 'A shimmering nocturnal scene where gaslight reflections mirror the star-filled sky.', whyAppeared: "Your dreamy, contemplative mood pairs beautifully with Van Gogh's night visions.", mode: 'precise', viewingTime: '15 min' },
  { id: 'p9', title: 'The Luncheon on the Grass', artist: 'Édouard Manet', year: '1863', museum: 'Museum of Modern Art', museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 4, Floor 5', image: img[4], tags: ['Realism', 'Bold', 'Nature'], description: 'A provocative picnic scene that scandalized Paris and launched modern art.', whyAppeared: "You appreciate art that is beautiful yet daring — Manet redefined painting.", mode: 'precise', viewingTime: '12 min' },
  { id: 'p10', title: 'In the Conservatory', artist: 'Édouard Manet', year: '1879', museum: 'The Metropolitan Museum of Art', museumAddress: '1000 5th Ave, New York', museumFloor: 'Gallery 810, 2nd Floor', image: img[5], tags: ['Impressionism', 'Romantic', 'Light'], description: "A fashionable couple pauses in a lush greenhouse, captured with Manet's brilliant brushwork.", whyAppeared: "Your taste for intimate, sunlit moments resonates with this beautifully composed scene.", mode: 'precise', viewingTime: '8 min' },
  { id: 'p11', title: 'Haystacks at Sunset', artist: 'Claude Monet', year: '1891', museum: 'Museum of Modern Art', museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 5, Floor 5', image: img[3], tags: ['Impressionism', 'Nature', 'Warm'], description: 'Golden light dissolves form into pure color as haystacks glow in the fading sun.', whyAppeared: "Your love of warm, peaceful scenes connects directly to Monet's obsessive study of light.", mode: 'precise', viewingTime: '10 min' },
  { id: 'p12', title: 'The Letter', artist: 'Mary Cassatt', year: '1891', museum: 'The Metropolitan Museum of Art', museumAddress: '1000 5th Ave, New York', museumFloor: 'Gallery 816, 2nd Floor', image: img[1], tags: ['Impressionism', 'Intimate', 'Tender'], description: 'A woman sealing a letter — a private moment rendered with remarkable tenderness.', whyAppeared: "Cassatt's intimate domestic scenes match your interest in quiet, personal moments.", mode: 'precise', viewingTime: '8 min' },

  // === BALANCED (12) ===
  { id: '5', title: 'Composition in Red and Blue', artist: 'Piet Mondrian', year: '1930', museum: 'Museum of Modern Art', museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 3, Floor 4', image: img[3], tags: ['Abstract', 'Geometric', 'Bold'], description: 'A perfectly balanced arrangement of primary colors and black lines.', whyAppeared: "Your taste for something bold and clean connects to Mondrian's radical simplicity.", mode: 'balanced', viewingTime: '8 min' },
  { id: '6', title: 'Steel Horizon', artist: 'Richard Serra', year: '1999', museum: 'Museum of Modern Art', museumAddress: '11 W 53rd St, New York', museumFloor: 'Sculpture Garden', image: img[4], tags: ['Sculpture', 'Contemporary', 'Intense'], description: 'Massive curved steel walls that reshape the space around them.', whyAppeared: "This stretches your comfort zone — Serra's installations are about feeling space.", mode: 'balanced', viewingTime: '15 min' },
  { id: '7', title: "The Dreamer's Garden", artist: 'Marc Chagall', year: '1962', museum: 'Museum of Modern Art', museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 2, Floor 5', image: img[5], tags: ['Surrealism', 'Dreamy', 'Joyful'], description: 'Floating figures, vibrant flowers, and impossible architecture merge in a dreamscape.', whyAppeared: "Your dreamy, playful sensibility matches Chagall's whimsical world.", mode: 'balanced', viewingTime: '10 min' },
  { id: '8', title: 'Urban Fragments', artist: 'Jean-Michel Basquiat', year: '1982', museum: 'Museum of Modern Art', museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 6, Floor 4', image: img[1], tags: ['Neo-Expressionism', 'Energetic', 'Street Art'], description: 'Raw, explosive canvases mixing graffiti, anatomy, and poetry.', whyAppeared: "You said energetic — Basquiat's work is pure creative adrenaline.", mode: 'balanced', viewingTime: '12 min' },
  { id: 'b5', title: 'The Persistence of Memory', artist: 'Salvador Dalí', year: '1931', museum: 'Museum of Modern Art', museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 5, Floor 5', image: img[0], tags: ['Surrealism', 'Dreamy', 'Iconic'], description: 'Soft melting watches draped over a barren landscape — time dissolving.', whyAppeared: "Your dreamy preferences connect to Dalí's exploration of time and the unconscious.", mode: 'balanced', viewingTime: '10 min' },
  { id: 'b6', title: "Campbell's Soup Cans", artist: 'Andy Warhol', year: '1962', museum: 'Museum of Modern Art', museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 4, Floor 4', image: img[2], tags: ['Pop Art', 'Bold', 'Iconic'], description: 'Thirty-two canvases that turned everyday objects into art.', whyAppeared: "You appreciate art that is playful yet provocative — Warhol challenged high culture.", mode: 'balanced', viewingTime: '8 min' },
  { id: 'b7', title: 'Broadway Boogie Woogie', artist: 'Piet Mondrian', year: '1943', museum: 'Museum of Modern Art', museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 3, Floor 4', image: img[3], tags: ['Abstract', 'Energetic', 'Jazz'], description: 'A vibrating grid that translates the rhythm of New York jazz into visual energy.', whyAppeared: "Your love of energy and rhythm connects to Mondrian's final masterpiece.", mode: 'balanced', viewingTime: '10 min' },
  { id: 'b8', title: "Les Demoiselles d'Avignon", artist: 'Pablo Picasso', year: '1907', museum: 'Museum of Modern Art', museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 2, Floor 5', image: img[4], tags: ['Cubism', 'Provocative', 'Groundbreaking'], description: 'Five angular figures that shattered classical beauty.', whyAppeared: "This connects your interest in bold art with the moment that changed art history.", mode: 'balanced', viewingTime: '15 min' },
  { id: 'b9', title: 'The Sleeping Gypsy', artist: 'Henri Rousseau', year: '1897', museum: 'Museum of Modern Art', museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 1, Floor 5', image: img[5], tags: ['Naïve Art', 'Mysterious', 'Dreamy'], description: 'A sleeping figure in a moonlit desert as a lion gently approaches.', whyAppeared: "Your taste for mystery and dreaminess matches this hypnotic nocturnal vision.", mode: 'balanced', viewingTime: '10 min' },
  { id: 'b10', title: 'Number 1A', artist: 'Jackson Pollock', year: '1948', museum: 'Museum of Modern Art', museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 7, Floor 4', image: img[0], tags: ['Abstract Expressionism', 'Intense', 'Energetic'], description: 'A massive web of dripped paint that captures pure creative energy.', whyAppeared: "Your energy-seeking preferences connect to Pollock's revolutionary painting.", mode: 'balanced', viewingTime: '12 min' },
  { id: 'b11', title: 'Girl Before a Mirror', artist: 'Pablo Picasso', year: '1932', museum: 'Museum of Modern Art', museumAddress: '11 W 53rd St, New York', museumFloor: 'Gallery 2, Floor 5', image: img[2], tags: ['Cubism', 'Identity', 'Bold'], description: 'A vivid portrait reflecting on vanity, identity, and the duality of self.', whyAppeared: "Your curiosity about identity and perception matches Picasso's psychological depth.", mode: 'balanced', viewingTime: '10 min' },
  { id: 'b12', title: 'A Sunday on La Grande Jatte', artist: 'Georges Seurat', year: '1886', museum: 'The Metropolitan Museum of Art', museumAddress: '1000 5th Ave, New York', museumFloor: 'Gallery 826, 2nd Floor', image: img[4], tags: ['Pointillism', 'Nature', 'Serene'], description: 'Thousands of colored dots compose a monumental scene of Parisian leisure.', whyAppeared: "This masterpiece bridges your love of calm scenes with innovative technique.", mode: 'balanced', viewingTime: '15 min' },

  // === STRETCH (12) ===
  { id: '9', title: 'Sacred Geometry', artist: 'Hilma af Klint', year: '1907', museum: 'Solomon R. Guggenheim Museum', museumAddress: '1071 5th Ave, New York', museumFloor: 'Rotunda Level 4', image: img[3], tags: ['Abstract', 'Spirituality', 'Pioneering'], description: 'Mystical paintings created decades before abstract art was "invented."', whyAppeared: "You mentioned spirituality — af Klint was painting the invisible before anyone else.", mode: 'stretch', viewingTime: '15 min' },
  { id: '10', title: 'The Watcher', artist: 'Alberto Giacometti', year: '1960', museum: 'Solomon R. Guggenheim Museum', museumAddress: '1071 5th Ave, New York', museumFloor: 'Rotunda Level 2', image: img[4], tags: ['Sculpture', 'Existential', 'Melancholic'], description: 'A tall, impossibly thin bronze figure standing alone.', whyAppeared: "This one challenges you — Giacometti's figures ask what it means to be present.", mode: 'stretch', viewingTime: '10 min' },
  { id: '11', title: 'Figures in Motion', artist: 'Alexander Calder', year: '1958', museum: 'Whitney Museum of American Art', museumAddress: '99 Gansevoort St, New York', museumFloor: 'Floor 6, Open Gallery', image: img[5], tags: ['Kinetic Art', 'Playful', 'Sculpture'], description: 'Colorful metal shapes suspended in air, turning with every breeze.', whyAppeared: "Your playful side will love this — Calder made sculpture as joyful as a circus.", mode: 'stretch', viewingTime: '10 min' },
  { id: '12', title: 'The Night Procession', artist: 'Kara Walker', year: '2005', museum: 'Whitney Museum of American Art', museumAddress: '99 Gansevoort St, New York', museumFloor: 'Floor 5', image: img[2], tags: ['Contemporary', 'Provocative', 'Narrative'], description: 'Dramatic silhouette installations that confront history through shadow.', whyAppeared: "This will push your boundaries — Walker's work is powerful narrative art.", mode: 'stretch', viewingTime: '15 min' },
  { id: 's5', title: 'Untitled (Skull)', artist: 'Jean-Michel Basquiat', year: '1981', museum: 'Whitney Museum of American Art', museumAddress: '99 Gansevoort St, New York', museumFloor: 'Floor 3', image: img[1], tags: ['Neo-Expressionism', 'Raw', 'Identity'], description: 'A visceral skull merging anatomy precision with graffiti energy.', whyAppeared: "Basquiat's skulls are about identity, mortality, and creative power.", mode: 'stretch', viewingTime: '10 min' },
  { id: 's6', title: 'Rain Room', artist: 'Random International', year: '2012', museum: 'Museum of Modern Art', museumAddress: '11 W 53rd St, New York', museumFloor: 'Floor 1, Installation Space', image: img[4], tags: ['Installation', 'Immersive', 'Technology'], description: 'Walk through falling rain without getting wet — sensors part the water around you.', whyAppeared: "An immersive experience that will change how you think about art.", mode: 'stretch', viewingTime: '20 min' },
  { id: 's7', title: 'The Weather Project', artist: 'Olafur Eliasson', year: '2003', museum: 'Solomon R. Guggenheim Museum', museumAddress: '1071 5th Ave, New York', museumFloor: 'Rotunda Ground Level', image: img[0], tags: ['Installation', 'Immersive', 'Nature'], description: 'A massive artificial sun fills the space with golden light and mist.', whyAppeared: "Your nature-loving side meets the cutting edge — Eliasson makes you feel weather.", mode: 'stretch', viewingTime: '15 min' },
  { id: 's8', title: 'Infinity Mirrored Room', artist: 'Yayoi Kusama', year: '2013', museum: 'Whitney Museum of American Art', museumAddress: '99 Gansevoort St, New York', museumFloor: 'Floor 8', image: img[3], tags: ['Installation', 'Dreamy', 'Infinite'], description: 'An endless field of softly glowing lights reflected infinitely in all directions.', whyAppeared: "Your dreamy tendencies deserve this cosmic expansion.", mode: 'stretch', viewingTime: '10 min' },
  { id: 's9', title: 'Marilyn Diptych', artist: 'Andy Warhol', year: '1962', museum: 'Solomon R. Guggenheim Museum', museumAddress: '1071 5th Ave, New York', museumFloor: 'Rotunda Level 3', image: img[2], tags: ['Pop Art', 'Iconic', 'Repetition'], description: 'Fifty images of Marilyn fading from vivid color to ghostly gray.', whyAppeared: "Warhol asks whether beauty can survive infinite reproduction.", mode: 'stretch', viewingTime: '10 min' },
  { id: 's10', title: 'Spiral Jetty (Documentation)', artist: 'Robert Smithson', year: '1970', museum: 'Solomon R. Guggenheim Museum', museumAddress: '1071 5th Ave, New York', museumFloor: 'Rotunda Level 5', image: img[5], tags: ['Land Art', 'Nature', 'Monumental'], description: "A massive spiral of basalt rock extending into Utah's Great Salt Lake.", whyAppeared: "Art that exists outdoors, shaped by time and water, not gallery walls.", mode: 'stretch', viewingTime: '12 min' },
  { id: 's11', title: 'Balloon Dog (Orange)', artist: 'Jeff Koons', year: '1994', museum: 'Whitney Museum of American Art', museumAddress: '99 Gansevoort St, New York', museumFloor: 'Floor 5, Sculpture Court', image: img[0], tags: ['Contemporary', 'Playful', 'Pop'], description: 'A monumental mirror-polished steel balloon animal — childhood nostalgia at gallery scale.', whyAppeared: "This challenges what you consider serious art — Koons blurs the line between toy and masterpiece.", mode: 'stretch', viewingTime: '8 min' },
  { id: 's12', title: 'Nan One Month After Being Battered', artist: 'Nan Goldin', year: '1984', museum: 'Museum of Modern Art', museumAddress: '11 W 53rd St, New York', museumFloor: 'Floor 3, Photography', image: img[1], tags: ['Photography', 'Raw', 'Intimate'], description: 'A self-portrait of unflinching vulnerability that redefined documentary photography.', whyAppeared: "This pushes into raw honesty — Goldin's work transforms personal pain into universal art.", mode: 'stretch', viewingTime: '10 min' },
];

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

// External data from JSON files
export const externalArtworks: Artwork[] = (externalArtworksData as any[]).map(a => ({
  ...a,
  mode: a.mode as 'precise' | 'balanced' | 'stretch',
}));

export const museums: Museum[] = museumsData as Museum[];
