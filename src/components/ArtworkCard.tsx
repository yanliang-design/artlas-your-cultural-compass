import { useState, useRef, useEffect } from 'react';
import { Heart, MapPin, Sparkles } from 'lucide-react';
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
  darkMode?: boolean;
}

const ArtworkCard = ({ artwork, isSelected, onToggle, onContinue, index = 0, isExpanded, scattered, size = 'md', rotation = 0, darkMode }: ArtworkCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isTapped, setIsTapped] = useState(false);
  const isMobile = useIsMobile();
  const cardRef = useRef<HTMLDivElement>(null);

  const showExpanded = isMobile ? isTapped : isHovered;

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
        className={`relative bg-white rounded-lg overflow-hidden border transition-all duration-300 shadow-md hover:shadow-xl ${
          isSelected ? 'border-primary ring-1 ring-primary/20' : 'border-border/30 hover:border-border'
        }`}
      >
        {/* Image */}
        <div
          className="overflow-hidden relative aspect-[4/5] cursor-pointer"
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

          {/* Heart badge — top right */}
          <button
            onClick={(e) => { e.stopPropagation(); onToggle(); }}
            className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
              isSelected
                ? 'bg-primary text-primary-foreground scale-110 shadow-md'
                : 'bg-white/80 text-muted-foreground hover:bg-primary hover:text-primary-foreground backdrop-blur-sm opacity-0 group-hover:opacity-100 shadow-sm'
            }`}
          >
            <Heart size={14} fill={isSelected ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Title area below image — always visible */}
        <div className="px-3 py-2.5 bg-white">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <p className="font-hand text-sm font-semibold leading-tight truncate text-foreground">
                {artwork.title}
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5 truncate italic">
                {artwork.artist}
              </p>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); onToggle(); }}
              className="flex-shrink-0 mt-0.5"
            >
              <Heart
                size={16}
                className={`transition-colors ${isSelected ? 'text-primary fill-primary' : 'text-muted-foreground/40 hover:text-primary'}`}
                fill={isSelected ? 'currentColor' : 'none'}
              />
            </button>
          </div>
        </div>

        {/* Expanded content */}
        <AnimatePresence>
          {showExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
              className="overflow-hidden bg-white"
            >
              <div className="px-3 pb-3 space-y-1.5">
                {/* Tags */}
                <div className="flex gap-1 flex-wrap">
                  {artwork.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="text-[9px] px-1.5 py-0.5 rounded-sm font-medium bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="text-xs text-muted-foreground">
                  {artwork.artist}, {artwork.year}
                </p>
                <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                  <MapPin size={8} /> {artwork.museum}
                </p>

                {/* Why matched */}
                <p className="text-[10px] leading-relaxed pt-1.5 italic text-muted-foreground/80 border-t border-border/50">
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
