import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { allArtworks, modeDescriptions } from '@/data/mockData';
import ArtworkCard from '@/components/ArtworkCard';
import type { Artwork } from '@/data/mockData';

type Mode = 'precise' | 'balanced' | 'stretch';

// Exhibition wall layout positions with rotation for a curated, free feel
const layoutPositions = [
  { col: '1 / 4', size: 'md' as const, rotate: -1.5 },
  { col: '5 / 7', size: 'sm' as const, rotate: 2 },
  { col: '8 / 13', size: 'lg' as const, rotate: -0.8 },
  { col: '2 / 5', size: 'md' as const, rotate: 1.2 },
  { col: '6 / 8', size: 'sm' as const, rotate: -2.5 },
  { col: '9 / 12', size: 'md' as const, rotate: 0.7 },
  { col: '1 / 6', size: 'lg' as const, rotate: 1 },
  { col: '7 / 9', size: 'sm' as const, rotate: -1.8 },
  { col: '10 / 13', size: 'md' as const, rotate: 2.2 },
  { col: '1 / 3', size: 'sm' as const, rotate: -0.5 },
  { col: '4 / 8', size: 'lg' as const, rotate: 1.5 },
  { col: '9 / 12', size: 'md' as const, rotate: -1.2 },
];

const Results = () => {
  const navigate = useNavigate();
  const { selectedArtworks, toggleArtwork } = useApp();
  const [mode, setMode] = useState<Mode>('precise');
  const [expandedArtwork, setExpandedArtwork] = useState<Artwork | null>(null);
  const nearbyRef = useRef<HTMLDivElement>(null);

  const filteredArtworks = allArtworks.filter(a => a.mode === mode);
  const modeInfo = modeDescriptions[mode];

  const nearbyArtworks = expandedArtwork
    ? allArtworks.filter(a => a.museum === expandedArtwork.museum && a.id !== expandedArtwork.id).slice(0, 4)
    : [];

  useEffect(() => {
    if (expandedArtwork && nearbyRef.current) {
      setTimeout(() => nearbyRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    }
  }, [expandedArtwork]);

  return (
    <div className="min-h-[calc(100vh-3.5rem)] px-4 py-8 max-w-7xl mx-auto pb-32">
      <button onClick={() => navigate('/')} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors text-sm">
        <ArrowLeft size={14} /> Back
      </button>

      {/* Hero header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl mx-auto text-center mb-12"
      >
        <span className="font-hand text-base text-primary/40 mb-2">~ curated for you ~</span>
        <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 tracking-tight">Your art awaits</h1>
        <p className="text-muted-foreground text-sm">Hover to explore, tap to collect.</p>
        <div className="w-16 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mt-3" />
      </motion.div>

      {/* Mode switcher */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="flex justify-center mb-4"
      >
        <div className="inline-flex bg-secondary rounded-lg p-0.5 shadow-sm">
          {(['precise', 'balanced', 'stretch'] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => { setMode(m); setExpandedArtwork(null); }}
              className={`px-5 py-2 text-sm font-medium transition-all rounded-md ${
                mode === m
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {modeDescriptions[m].title}
            </button>
          ))}
        </div>
      </motion.div>

      <p className="text-center text-sm text-muted-foreground mb-14 max-w-md mx-auto">{modeInfo.whyCard}</p>

      {/* Exhibition wall — scattered editorial grid */}
      <div className="exhibition-wall mb-10">
        {filteredArtworks.map((artwork, i) => {
          const pos = layoutPositions[i % layoutPositions.length];
          return (
            <div
              key={artwork.id}
              className="exhibition-item"
              style={{ gridColumn: pos.col }}
            >
              <ArtworkCard
                artwork={artwork}
                isSelected={!!selectedArtworks.find(a => a.id === artwork.id)}
                onToggle={() => toggleArtwork(artwork)}
                onContinue={() => setExpandedArtwork(expandedArtwork?.id === artwork.id ? null : artwork)}
                isExpanded={expandedArtwork?.id === artwork.id}
                index={i}
                scattered
                size={pos.size}
                rotation={pos.rotate}
              />
            </div>
          );
        })}
      </div>

      {/* Similar works nearby — micro-curation cluster */}
      {expandedArtwork && nearbyArtworks.length > 0 && (
        <motion.div
          ref={nearbyRef}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-3xl mx-auto mb-10"
        >
          {/* Connector line */}
          <div className="flex justify-center mb-4">
            <div className="w-px h-8 bg-gradient-to-b from-transparent via-border to-border" />
          </div>

          <div className="relative">
            {/* Label */}
            <div className="flex items-center gap-3 mb-5">
              <span className="editorial-label">Similar works nearby</span>
              <span className="flex-1 h-px bg-border/60" />
              <button onClick={() => setExpandedArtwork(null)} className="text-[10px] text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider font-medium">
                Close
              </button>
            </div>

            <p className="text-xs text-muted-foreground mb-5 max-w-sm">
              More works at <span className="font-medium text-foreground">{expandedArtwork.museum}</span> that match your taste.
            </p>

            {/* Mini cluster — scattered like the main wall */}
            <div className="nearby-cluster">
              {nearbyArtworks.map((artwork, i) => {
                const nearbyRotations = [1.5, -2, 1, -1.5];
                return (
                  <div
                    key={artwork.id}
                    className={`nearby-item ${i === 0 ? 'nearby-feature' : 'nearby-small'}`}
                  >
                    <ArtworkCard
                      artwork={artwork}
                      isSelected={!!selectedArtworks.find(a => a.id === artwork.id)}
                      onToggle={() => toggleArtwork(artwork)}
                      index={i}
                      size={i === 0 ? 'md' : 'sm'}
                      rotation={nearbyRotations[i] || 0}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}

      {/* Floating selection bar */}
      {selectedArtworks.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed bottom-6 left-0 right-0 flex justify-center z-50 px-4"
        >
          <div className="bg-foreground/95 backdrop-blur-md text-background px-5 py-3 rounded-xl shadow-lg flex items-center gap-4">
            <span className="text-sm font-medium">
              {selectedArtworks.length} {selectedArtworks.length === 1 ? 'artwork' : 'artworks'} collected
            </span>
            <button
              onClick={() => navigate('/route')}
              className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-1.5"
            >
              Plan route <ArrowRight size={13} />
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Results;
