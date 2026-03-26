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
}

const scatterStyles = [
  { rotate: -2, scale: 0.95, translateY: 8 },
  { rotate: 1.5, scale: 1.02, translateY: -4 },
  { rotate: -1, scale: 0.98, translateY: 12 },
  { rotate: 2.5, scale: 1.0, translateY: -8 },
  { rotate: -0.5, scale: 1.03, translateY: 4 },
  { rotate: 1, scale: 0.96, translateY: -12 },
  { rotate: -3, scale: 1.01, translateY: 6 },
  { rotate: 0.5, scale: 0.97, translateY: -6 },
  { rotate: 2, scale: 1.04, translateY: 10 },
  { rotate: -1.5, scale: 0.99, translateY: -2 },
  { rotate: 1.8, scale: 1.0, translateY: 14 },
  { rotate: -2.2, scale: 0.94, translateY: -10 },
];

const ArtworkCard = ({ artwork, isSelected, onToggle, onContinue, index = 0, isExpanded, scattered, size = 'md' }: ArtworkCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isTapped, setIsTapped] = useState(false);
  const isMobile = useIsMobile();
  const cardRef = useRef<HTMLDivElement>(null);

  const showExpanded = isMobile ? isTapped : isHovered;
  const scatter = scattered ? scatterStyles[index % scatterStyles.length] : { rotate: 0, scale: 1, translateY: 0 };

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

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20, rotate: scatter.rotate }}
      animate={{
        opacity: 1,
        y: scatter.translateY,
        rotate: showExpanded ? 0 : scatter.rotate,
        scale: showExpanded ? 1.05 : scatter.scale,
      }}
      transition={{ duration: 0.5, delay: index * 0.04, ease: [0.23, 1, 0.32, 1] }}
      className="relative"
      style={{ zIndex: showExpanded ? 50 : 1 }}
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
        animate={{
          boxShadow: showExpanded
            ? '0 20px 50px -12px rgba(0,0,0,0.2), 0 8px 20px -8px rgba(0,0,0,0.1)'
            : isSelected
            ? '0 4px 16px -4px rgba(0,0,0,0.12)'
            : '0 2px 8px -2px rgba(0,0,0,0.06)',
        }}
        transition={{ duration: 0.3 }}
        className={`relative bg-card rounded-lg overflow-hidden border transition-colors duration-300 cursor-pointer ${
          isSelected
            ? 'border-primary ring-1 ring-primary/20'
            : 'border-border/60 hover:border-border'
        }`}
      >
        {/* Thumbnail image — always visible */}
        <div
          className={`overflow-hidden relative transition-all duration-500 ${
            showExpanded ? 'aspect-[4/3]' : size === 'lg' ? 'aspect-[4/5]' : size === 'sm' ? 'aspect-square' : 'aspect-[3/4]'
          }`}
          onClick={() => {
            if (showExpanded) onToggle();
          }}
        >
          <img
            src={artwork.image}
            alt={artwork.title}
            className={`w-full h-full object-cover transition-transform duration-700 ${
              showExpanded ? 'scale-[1.02]' : 'scale-100'
            }`}
          />

          {/* Selection badge — always visible */}
          <button
            onClick={(e) => { e.stopPropagation(); onToggle(); }}
            className={`absolute top-2.5 right-2.5 w-7 h-7 rounded-full flex items-center justify-center transition-all shadow-sm ${
              isSelected
                ? 'bg-primary text-primary-foreground scale-110'
                : 'bg-card/80 text-muted-foreground hover:bg-primary hover:text-primary-foreground backdrop-blur-sm'
            }`}
          >
            {isSelected ? <Check size={12} /> : <Plus size={12} />}
          </button>

          {/* Thumbnail label overlay — visible when collapsed */}
          <AnimatePresence>
            {!showExpanded && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute bottom-0 left-0 right-0 p-2.5 bg-gradient-to-t from-black/50 via-black/20 to-transparent"
              >
                <p className="text-white text-xs font-semibold leading-tight truncate font-display">
                  {artwork.title}
                </p>
                <p className="text-white/70 text-[10px] mt-0.5 truncate">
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
              <div className="p-3.5 space-y-1.5">
                {/* Tags */}
                <div className="flex gap-1 flex-wrap">
                  {artwork.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="text-[10px] bg-secondary text-secondary-foreground px-2 py-0.5 rounded-sm font-medium">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="font-display text-[15px] font-semibold leading-snug text-foreground">
                  {artwork.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {artwork.artist}, {artwork.year}
                </p>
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
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default ArtworkCard;
