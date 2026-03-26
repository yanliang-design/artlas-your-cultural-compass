import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { allArtworks, modeDescriptions } from '@/data/mockData';
import ArtworkCard from '@/components/ArtworkCard';
import type { Artwork } from '@/data/mockData';

type Mode = 'precise' | 'balanced' | 'stretch';

// Cosmos-inspired layout: varied sizes with generous spacing
const layoutPositions = [
  { col: '1 / 4', size: 'md' as const, rotate: -1.5 },
  { col: '5 / 8', size: 'lg' as const, rotate: 1.2 },
  { col: '9 / 12', size: 'sm' as const, rotate: -2 },
  { col: '2 / 5', size: 'sm' as const, rotate: 2.5 },
  { col: '6 / 8', size: 'md' as const, rotate: -0.8 },
  { col: '9 / 13', size: 'lg' as const, rotate: 0.7 },
  { col: '1 / 5', size: 'lg' as const, rotate: 1 },
  { col: '6 / 9', size: 'sm' as const, rotate: -1.8 },
  { col: '10 / 13', size: 'md' as const, rotate: 2.2 },
  { col: '1 / 4', size: 'sm' as const, rotate: -0.5 },
  { col: '5 / 9', size: 'lg' as const, rotate: 1.5 },
  { col: '10 / 13', size: 'md' as const, rotate: -1.2 },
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
    <div className="min-h-[calc(100vh-3.5rem)] results-dark-bg pb-32">
      {/* Floating hand-drawn decorations */}
      <div className="absolute top-20 left-8 text-white/[0.07] font-hand text-6xl select-none pointer-events-none hidden lg:block animate-float">✦</div>
      <div className="absolute top-48 right-12 text-white/[0.05] font-hand text-4xl select-none pointer-events-none hidden lg:block" style={{ animationDelay: '2s' }}>～</div>
      <div className="absolute top-[60%] left-16 text-white/[0.06] font-hand text-5xl select-none pointer-events-none hidden lg:block animate-float" style={{ animationDelay: '3s' }}>◇</div>
      <div className="absolute top-[40%] right-20 text-white/[0.04] font-hand text-3xl select-none pointer-events-none hidden lg:block">✧ · ✧</div>

      <div className="relative px-4 py-8 max-w-7xl mx-auto">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-white/50 hover:text-white/80 mb-8 transition-colors text-sm">
          <ArrowLeft size={14} /> Back
        </button>

        {/* Hero header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center mb-12"
        >
          <span className="font-hand text-base text-white/30 mb-2">~ curated for you ~</span>
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 tracking-tight text-white/95">Your art awaits</h1>
          <p className="text-white/40 text-sm">Hover to explore, tap to collect.</p>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mt-3" />
        </motion.div>

        {/* Mode switcher */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex justify-center mb-4"
        >
          <div className="inline-flex bg-white/[0.08] rounded-lg p-0.5 backdrop-blur-sm">
            {(['precise', 'balanced', 'stretch'] as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setExpandedArtwork(null); }}
                className={`px-5 py-2 text-sm font-medium transition-all rounded-md ${
                  mode === m
                    ? 'bg-white/15 text-white shadow-sm'
                    : 'text-white/50 hover:text-white/70'
                }`}
              >
                {modeDescriptions[m].title}
              </button>
            ))}
          </div>
        </motion.div>

        <p className="text-center text-sm text-white/35 mb-14 max-w-md mx-auto">{modeInfo.whyCard}</p>

        {/* Exhibition wall */}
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
                  darkMode
                />
              </div>
            );
          })}
        </div>

        {/* Similar works nearby */}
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
              <div className="w-px h-8 bg-gradient-to-b from-transparent via-white/20 to-white/20" />
            </div>

            <div className="relative">
              <div className="flex items-center gap-3 mb-5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40 font-body">Similar works nearby</span>
                <span className="flex-1 h-px bg-white/10" />
                <button onClick={() => setExpandedArtwork(null)} className="text-[10px] text-white/30 hover:text-white/60 transition-colors uppercase tracking-wider font-medium">
                  Close
                </button>
              </div>

              <p className="text-xs text-white/35 mb-5 max-w-sm">
                More works at <span className="font-medium text-white/60">{expandedArtwork.museum}</span> that match your taste.
              </p>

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
                        darkMode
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
            <div className="bg-white/95 backdrop-blur-md text-foreground px-5 py-3 rounded-xl shadow-lg flex items-center gap-4">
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
    </div>
  );
};

export default Results;
