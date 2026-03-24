import { Check, Plus, MapPin, ArrowRight } from 'lucide-react';
import type { Artwork } from '@/data/mockData';

interface ArtworkCardProps {
  artwork: Artwork;
  isSelected: boolean;
  onToggle: () => void;
  onContinue?: () => void;
  index?: number;
}

const rotations = ['-1.5deg', '1deg', '-0.5deg', '1.5deg', '-1deg', '0.5deg'];

const ArtworkCard = ({ artwork, isSelected, onToggle, onContinue, index = 0 }: ArtworkCardProps) => {
  const rotation = rotations[index % rotations.length];

  return (
    <div
      className={`group relative bg-card rounded-lg overflow-hidden sticker-shadow hover-lift cursor-pointer transition-all duration-300 ${
        isSelected ? 'ring-2 ring-primary ring-offset-2 ring-offset-background' : ''
      }`}
      style={{ transform: `rotate(${rotation})` }}
      onClick={onToggle}
    >
      {/* Tape */}
      <div
        className="absolute -top-2 left-1/2 w-12 h-5 tape-strip rounded-sm z-10"
        style={{ transform: 'translateX(-50%) rotate(-2deg)' }}
      />

      {/* Image */}
      <div className="aspect-[4/3] overflow-hidden relative">
        <img
          src={artwork.image}
          alt={artwork.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Continue from here - overlay on image for visibility */}
        {onContinue && (
          <button
            onClick={(e) => { e.stopPropagation(); onContinue(); }}
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/80 to-transparent px-4 py-3 flex items-center justify-between text-background opacity-0 group-hover:opacity-100 transition-all duration-300"
          >
            <span className="font-handwritten text-base font-medium">Continue from here</span>
            <ArrowRight size={16} />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-handwritten text-xl font-semibold leading-tight">{artwork.title}</h3>
          <button
            onClick={(e) => { e.stopPropagation(); onToggle(); }}
            className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all ${
              isSelected
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground'
            }`}
          >
            {isSelected ? <Check size={14} /> : <Plus size={14} />}
          </button>
        </div>

        <p className="text-sm text-muted-foreground">{artwork.artist}, {artwork.year}</p>

        <div className="flex flex-wrap gap-1.5">
          {artwork.tags.map(tag => (
            <span key={tag} className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground">
              {tag}
            </span>
          ))}
        </div>

        <p className="text-sm text-foreground/80 line-clamp-2">{artwork.description}</p>

        {/* Why this appeared */}
        <div className="paper-bg rounded-md p-2.5 dashed-warm">
          <p className="text-xs text-muted-foreground italic">
            <span className="font-handwritten text-sm not-italic text-primary">Why this? </span>
            {artwork.whyAppeared}
          </p>
        </div>

        <p className="text-xs text-muted-foreground flex items-center gap-1">
          <MapPin size={10} /> {artwork.museum}
        </p>
      </div>
    </div>
  );
};

export default ArtworkCard;
