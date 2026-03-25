import { Check, Plus, MapPin, ChevronDown } from 'lucide-react';
import type { Artwork } from '@/data/mockData';

interface ArtworkCardProps {
  artwork: Artwork;
  isSelected: boolean;
  onToggle: () => void;
  onContinue?: () => void;
  index?: number;
}

const ArtworkCard = ({ artwork, isSelected, onToggle, onContinue, index = 0 }: ArtworkCardProps) => {
  return (
    <div
      className={`group relative bg-card rounded-lg overflow-hidden border transition-all duration-300 hover-lift cursor-pointer ${
        isSelected ? 'border-primary ring-1 ring-primary/20' : 'border-border'
      }`}
      onClick={onToggle}
    >
      {/* Image */}
      <div className="aspect-[4/3] overflow-hidden relative">
        <img
          src={artwork.image}
          alt={artwork.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {/* Select button overlay */}
        <button
          onClick={(e) => { e.stopPropagation(); onToggle(); }}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-sm ${
            isSelected
              ? 'bg-primary text-primary-foreground'
              : 'bg-card/90 text-muted-foreground hover:bg-primary hover:text-primary-foreground backdrop-blur-sm'
          }`}
        >
          {isSelected ? <Check size={14} /> : <Plus size={14} />}
        </button>
      </div>

      {/* Content */}
      <div className="p-4 space-y-2">
        <h3 className="font-display text-lg font-semibold leading-tight">{artwork.title}</h3>
        <p className="text-sm text-muted-foreground">{artwork.artist}, {artwork.year}</p>
        
        <p className="text-xs text-muted-foreground flex items-center gap-1">
          <MapPin size={10} /> {artwork.museum}
        </p>

        {/* Why this matched */}
        <p className="text-sm text-foreground/70 leading-relaxed pt-1 border-t border-border">
          {artwork.whyAppeared}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 pt-1">
          {artwork.tags.map(tag => (
            <span key={tag} className="text-[11px] bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full">
              {tag}
            </span>
          ))}
        </div>

        {/* Explore nearby */}
        {onContinue && (
          <button
            onClick={(e) => { e.stopPropagation(); onContinue(); }}
            className="w-full mt-2 flex items-center justify-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 py-2 border border-primary/20 rounded-md hover:bg-primary/5 transition-colors"
          >
            <ChevronDown size={14} />
            Show similar nearby artworks
          </button>
        )}
      </div>
    </div>
  );
};

export default ArtworkCard;
