import { Check, Plus, MapPin, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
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
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.04, ease: 'easeOut' }}
      className={`group relative bg-card rounded-lg overflow-hidden border transition-all duration-300 cursor-pointer ${
        isSelected
          ? 'border-primary ring-1 ring-primary/20 shadow-md'
          : 'border-border hover:shadow-lg hover:-translate-y-1'
      }`}
      onClick={onToggle}
    >
      {/* Image */}
      <div className="aspect-[4/3] overflow-hidden relative">
        <img
          src={artwork.image}
          alt={artwork.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        {/* Selection button */}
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
        {/* Tags */}
        <div className="absolute bottom-0 left-0 right-0 p-2.5 bg-gradient-to-t from-black/40 to-transparent">
          <div className="flex gap-1">
            {artwork.tags.slice(0, 2).map(tag => (
              <span key={tag} className="text-[10px] bg-white/90 text-foreground/80 px-2 py-0.5 rounded-sm font-medium">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-3.5 space-y-1">
        <h3 className="font-display text-[15px] font-semibold leading-snug">{artwork.title}</h3>
        <p className="text-sm text-muted-foreground">{artwork.artist}, {artwork.year}</p>
        <p className="text-[11px] text-muted-foreground flex items-center gap-1">
          <MapPin size={9} /> {artwork.museum}
        </p>

        {/* Why matched */}
        <p className="text-[11px] text-muted-foreground/80 leading-relaxed pt-2 border-t border-border/60 italic font-light">
          {artwork.whyAppeared}
        </p>
      </div>

      {/* Similar nearby */}
      {onContinue && (
        <button
          onClick={(e) => { e.stopPropagation(); onContinue(); }}
          className={`w-full flex items-center justify-center gap-1.5 text-[11px] font-medium py-2 border-t transition-colors ${
            isExpanded
              ? 'bg-primary/5 text-primary border-primary/20'
              : 'bg-secondary/40 text-muted-foreground border-border hover:bg-primary/5 hover:text-primary'
          }`}
        >
          <Sparkles size={11} />
          {isExpanded ? 'Showing similar nearby' : 'Similar nearby'}
        </button>
      )}
    </motion.div>
  );
};

export default ArtworkCard;
