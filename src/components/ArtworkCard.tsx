import { useState, useRef, useEffect } from 'react';
import { Check, Plus, MapPin, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Artwork } from '@/data/mockData';
import { useIsMobile } from '@/hooks/use-mobile';

interface ArtworkCardProps {
  artwork: Artwork;
  isSelected: boolean;
  onToggle: () => void;
  onContinue?: () => void;
  index?: number;
  isExpanded?: boolean;
  scattered?: boolean;
  size?: 'sm' | 'md' | 'lg';
  rotation?: number;
}

const ArtworkCard = ({ artwork, isSelected, onToggle, onContinue, index = 0, isExpanded, scattered, size = 'md', rotation = 0 }: ArtworkCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isTapped, setIsTapped] = useState(false);
  const isMobile = useIsMobile();
  const cardRef = useRef<HTMLDivElement>(null);

  const showExpanded = isMobile ? isTapped : isHovered;

  // Close on outside tap (mobile)
  useEffect(() => {
    if (!isMobile || !isTapped) return;
    const handler = (e: TouchEvent) => {
      if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
        setIsTapped(false);
      }
    };
    document.addEventListener('touchstart', handler);
    return () => document.removeEventListener('touchstart', handler);
  }, [isMobile, isTapped]);

  const aspectClass = size === 'lg' ? 'aspect-[3/4]' : size === 'sm' ? 'aspect-[5/6]' : 'aspect-[4/5]';

  return (
    <div
      ref={cardRef}
      className="relative group"
      onMouseEnter={() => !isMobile && setIsHovered(true)}
      onMouseLeave={() => !isMobile && setIsHovered(false)}
      onTouchEnd={(e) => {
        if (isMobile && !showExpanded) {
          e.preventDefault();
          setIsTapped(true);
        }
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 14, rotate: rotation }}
        animate={{ opacity: 1, y: 0, rotate: rotation }}
        whileHover={{ rotate: 0, scale: 1.02 }}
        transition={{ duration: 0.5, delay: index * 0.04, ease: [0.23, 1, 0.32, 1] }}
        className={`relative bg-card rounded-md overflow-hidden border transition-all duration-300 ${
          isSelected
            ? 'border-primary ring-1 ring-primary/20 shadow-md'
            : 'border-border/40 hover:border-border shadow-sm hover:shadow-md'
        }`}
      >
        {/* Image */}
        <div
          className={`overflow-hidden relative ${aspectClass} cursor-pointer`}
          onClick={() => {
            if (showExpanded) onToggle();
          }}
        >
          <img
            src={artwork.image}
            alt={artwork.title}
            className={`w-full h-full object-cover transition-transform duration-700 ${
              showExpanded ? 'scale-[1.03]' : 'scale-100'
            }`}
          />

          {/* Selection badge */}
          <button
            onClick={(e) => { e.stopPropagation(); onToggle(); }}
            className={`absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center transition-all shadow-sm ${
              isSelected
                ? 'bg-primary text-primary-foreground scale-110'
                : 'bg-card/80 text-muted-foreground hover:bg-primary hover:text-primary-foreground backdrop-blur-sm opacity-0 group-hover:opacity-100'
            }`}
          >
            {isSelected ? <Check size={12} /> : <Plus size={12} />}
          </button>

          {/* Minimal label overlay — only title + artist, very subtle */}
          <AnimatePresence>
            {!showExpanded && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute bottom-0 left-0 right-0 p-2.5 bg-gradient-to-t from-black/40 to-transparent"
              >
                <p className="text-white text-[11px] font-semibold leading-tight truncate font-display">
                  {artwork.title}
                </p>
                <p className="text-white/60 text-[9px] mt-0.5 truncate">
                  {artwork.artist}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Expanded content — shown on hover/tap */}
        <AnimatePresence>
          {showExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
              className="overflow-hidden"
            >
              <div className="p-3 space-y-1.5">
                {/* Tags */}
                <div className="flex gap-1 flex-wrap">
                  {artwork.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="text-[9px] bg-secondary text-secondary-foreground px-1.5 py-0.5 rounded-sm font-medium">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="font-display text-sm font-semibold leading-snug text-foreground">
                  {artwork.title}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {artwork.artist}, {artwork.year}
                </p>
                <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                  <MapPin size={8} /> {artwork.museum}
                </p>

                {/* Why matched */}
                <p className="text-[10px] text-muted-foreground/80 leading-relaxed pt-1.5 border-t border-border/50 italic font-light">
                  {artwork.whyAppeared}
                </p>
              </div>

              {/* Similar nearby */}
              {onContinue && (
                <button
                  onClick={(e) => { e.stopPropagation(); onContinue(); }}
                  className={`w-full flex items-center justify-center gap-1.5 text-[10px] font-medium py-2 border-t transition-colors ${
                    isExpanded
                      ? 'bg-primary/5 text-primary border-primary/20'
                      : 'bg-secondary/30 text-muted-foreground border-border/50 hover:bg-primary/5 hover:text-primary'
                  }`}
                >
                  <Sparkles size={10} />
                  {isExpanded ? 'Showing similar nearby' : 'Similar nearby'}
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default ArtworkCard;
