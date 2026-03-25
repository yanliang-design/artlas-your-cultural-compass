import { Check, Plus, MapPin, Sparkles } from 'lucide-react';
import type { Artwork } from '@/data/mockData';

interface ArtworkCardProps {
  artwork: Artwork;
  isSelected: boolean;
  onToggle: () => void;
  onContinue?: () => void;
  index?: number;
  isExpanded?: boolean;
}

// Subtle playful transforms — slight rotation and offset per card
const cardTransforms = [
  'rotate-[-0.8deg] translate-y-[2px]',
  'rotate-[0.5deg] translate-y-[-1px]',
  'rotate-[-0.3deg] translate-y-[3px]',
  'rotate-[0.7deg] translate-y-[-2px]',
  'rotate-[-0.5deg] translate-y-[1px]',
  'rotate-[0.4deg] translate-y-[-3px]',
  'rotate-[-0.6deg] translate-y-[2px]',
  'rotate-[0.3deg] translate-y-[-1px]',
  'rotate-[-0.4deg] translate-y-[3px]',
  'rotate-[0.6deg] translate-y-[-2px]',
  'rotate-[-0.2deg] translate-y-[1px]',
  'rotate-[0.8deg] translate-y-[-1px]',
];

const ArtworkCard = ({ artwork, isSelected, onToggle, onContinue, index = 0, isExpanded }: ArtworkCardProps) => {
  const transform = cardTransforms[index % cardTransforms.length];

  return (
    <div
      className={`group relative bg-card rounded-lg overflow-hidden border transition-all duration-300 hover:rotate-0 hover:translate-y-0 cursor-pointer ${transform} ${
        isSelected ? 'border-primary ring-1 ring-primary/20 shadow-md' : 'border-border hover:shadow-lg'
      }`}
      onClick={onToggle}
    >
      {/* Image — sticker-like with slight inner shadow */}
      <div className="aspect-[4/3] overflow-hidden relative">
        <img
          src={artwork.image}
          alt={artwork.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {/* Select button */}
        <button
          onClick={(e) => { e.stopPropagation(); onToggle(); }}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-sm ${
            isSelected
              ? 'bg-primary text-primary-foreground scale-110'
              : 'bg-card/90 text-muted-foreground hover:bg-primary hover:text-primary-foreground backdrop-blur-sm'
          }`}
        >
          {isSelected ? <Check size={14} /> : <Plus size={14} />}
        </button>
      </div>

      {/* Content — clear hierarchy */}
      <div className="p-4 space-y-1.5">
        {/* 1. Title */}
        <h3 className="font-display text-lg font-semibold leading-tight">{artwork.title}</h3>
        {/* 2. Artist */}
        <p className="text-sm text-muted-foreground">{artwork.artist}, {artwork.year}</p>
        {/* 3. Museum */}
        <p className="text-xs text-muted-foreground flex items-center gap-1">
          <MapPin size={10} /> {artwork.museum}
        </p>

        {/* 4. Why this matched — editorial italic */}
        <p className="text-sm text-foreground/70 leading-relaxed pt-2 border-t border-border italic">
          {artwork.whyAppeared}
        </p>

        {/* 5. Tags */}
        <div className="flex flex-wrap gap-1 pt-1">
          {artwork.tags.map(tag => (
            <span key={tag} className="text-[11px] bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Similar nearby — prominent bottom bar */}
      {onContinue && (
        <button
          onClick={(e) => { e.stopPropagation(); onContinue(); }}
          className={`w-full flex items-center justify-center gap-2 text-sm font-medium py-3 border-t transition-colors ${
            isExpanded
              ? 'bg-primary/10 text-primary border-primary/20'
              : 'bg-secondary/50 text-muted-foreground border-border hover:bg-primary/5 hover:text-primary'
          }`}
        >
          <Sparkles size={13} />
          {isExpanded ? 'Showing similar nearby ↓' : 'Show similar nearby artworks'}
        </button>
      )}
    </div>
  );
};

export default ArtworkCard;
