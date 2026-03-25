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

const cardTransforms = [
  'rotate-[-1deg] translate-y-[3px]',
  'rotate-[0.7deg] translate-y-[-2px]',
  'rotate-[-0.4deg] translate-y-[4px]',
  'rotate-[1deg] translate-y-[-3px]',
  'rotate-[-0.6deg] translate-y-[2px]',
  'rotate-[0.5deg] translate-y-[-4px]',
  'rotate-[-0.8deg] translate-y-[3px]',
  'rotate-[0.4deg] translate-y-[-1px]',
  'rotate-[-0.3deg] translate-y-[5px]',
  'rotate-[0.9deg] translate-y-[-2px]',
  'rotate-[-0.5deg] translate-y-[1px]',
  'rotate-[0.6deg] translate-y-[-3px]',
];

const ArtworkCard = ({ artwork, isSelected, onToggle, onContinue, index = 0, isExpanded }: ArtworkCardProps) => {
  const transform = cardTransforms[index % cardTransforms.length];

  return (
    <div
      className={`group relative bg-card rounded-xl overflow-hidden border-2 transition-all duration-300 hover:rotate-0 hover:translate-y-0 cursor-pointer ${transform} ${
        isSelected ? 'border-primary ring-2 ring-primary/15 shadow-lg' : 'border-border/60 hover:shadow-xl'
      }`}
      onClick={onToggle}
    >
      {/* Image — sticker-like */}
      <div className="aspect-[4/3] overflow-hidden relative">
        <img
          src={artwork.image}
          alt={artwork.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        {/* Select button */}
        <button
          onClick={(e) => { e.stopPropagation(); onToggle(); }}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-md ${
            isSelected
              ? 'bg-primary text-primary-foreground scale-110'
              : 'bg-card/90 text-muted-foreground hover:bg-primary hover:text-primary-foreground backdrop-blur-sm'
          }`}
        >
          {isSelected ? <Check size={15} /> : <Plus size={15} />}
        </button>
      </div>

      {/* Content — clear hierarchy */}
      <div className="p-4 space-y-1.5">
        <h3 className="font-hand text-xl font-semibold leading-tight">{artwork.title}</h3>
        <p className="text-sm text-muted-foreground font-body">{artwork.artist}, {artwork.year}</p>
        <p className="text-xs text-muted-foreground flex items-center gap-1 font-body">
          <MapPin size={10} /> {artwork.museum}
        </p>

        {/* Why this matched */}
        <p className="text-sm text-foreground/70 leading-relaxed pt-2 border-t border-border font-body italic">
          {artwork.whyAppeared}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 pt-1">
          {artwork.tags.map(tag => (
            <span key={tag} className="text-[11px] bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full font-body">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Similar nearby — prominent bottom bar */}
      {onContinue && (
        <button
          onClick={(e) => { e.stopPropagation(); onContinue(); }}
          className={`w-full flex items-center justify-center gap-2 text-sm font-medium py-3 border-t transition-colors font-hand text-base ${
            isExpanded
              ? 'bg-primary/10 text-primary border-primary/20'
              : 'bg-secondary/50 text-muted-foreground border-border hover:bg-primary/5 hover:text-primary'
          }`}
        >
          <Sparkles size={13} />
          {isExpanded ? 'Showing similar nearby ↓' : 'Find similar nearby'}
        </button>
      )}
    </div>
  );
};

export default ArtworkCard;
