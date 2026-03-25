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

const ArtworkCard = ({ artwork, isSelected, onToggle, onContinue, index = 0, isExpanded }: ArtworkCardProps) => {
  return (
    <div
      className={`group relative bg-card rounded-lg overflow-hidden border transition-all duration-300 cursor-pointer hover-lift ${
        isSelected ? 'border-primary ring-1 ring-primary/20 shadow-md' : 'border-border hover:shadow-md'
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
        {/* Tags overlay */}
        <div className="absolute bottom-2 left-2 flex gap-1">
          {artwork.tags.slice(0, 2).map(tag => (
            <span key={tag} className="text-[10px] bg-background/80 backdrop-blur-sm text-foreground/80 px-2 py-0.5 rounded-sm">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-1.5">
        <h3 className="font-display text-base font-semibold leading-tight">{artwork.title}</h3>
        <p className="text-sm text-muted-foreground">{artwork.artist}, {artwork.year}</p>
        <p className="text-xs text-muted-foreground flex items-center gap-1">
          <MapPin size={10} /> {artwork.museum}
        </p>

        {/* Why matched */}
        <p className="text-xs text-muted-foreground leading-relaxed pt-2 border-t border-border italic">
          {artwork.whyAppeared}
        </p>
      </div>

      {/* Similar nearby */}
      {onContinue && (
        <button
          onClick={(e) => { e.stopPropagation(); onContinue(); }}
          className={`w-full flex items-center justify-center gap-1.5 text-xs font-medium py-2.5 border-t transition-colors ${
            isExpanded
              ? 'bg-primary/5 text-primary border-primary/20'
              : 'bg-secondary/50 text-muted-foreground border-border hover:bg-primary/5 hover:text-primary'
          }`}
        >
          <Sparkles size={12} />
          {isExpanded ? 'Showing similar nearby' : 'Similar nearby'}
        </button>
      )}
    </div>
  );
};

export default ArtworkCard;
