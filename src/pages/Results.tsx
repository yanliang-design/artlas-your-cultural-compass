import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { allArtworks, modeDescriptions } from '@/data/mockData';
import ArtworkCard from '@/components/ArtworkCard';
import type { Artwork } from '@/data/mockData';

type Mode = 'precise' | 'balanced' | 'stretch';

const Results = () => {
  const navigate = useNavigate();
  const { selectedArtworks, toggleArtwork } = useApp();
  const [mode, setMode] = useState<Mode>('precise');
  const [expandedArtwork, setExpandedArtwork] = useState<Artwork | null>(null);
  const nearbyRef = useRef<HTMLDivElement>(null);

  const filteredArtworks = allArtworks.filter(a => a.mode === mode);
  const modeInfo = modeDescriptions[mode];

  const nearbyArtworks = expandedArtwork
    ? allArtworks.filter(a => a.museum === expandedArtwork.museum && a.id !== expandedArtwork.id).slice(0, 6)
    : [];

  useEffect(() => {
    if (expandedArtwork && nearbyRef.current) {
      setTimeout(() => nearbyRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    }
  }, [expandedArtwork]);

  return (
    <div className="min-h-[calc(100vh-3.5rem)] px-4 py-8 max-w-6xl mx-auto pb-32">
      <button onClick={() => navigate('/')} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors text-sm">
        <ArrowLeft size={14} /> Back
      </button>

      {/* Hero header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl mx-auto text-center mb-10"
      >
        <p className="editorial-label mb-3">Curated Selection</p>
        <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 tracking-tight">Your art awaits</h1>
        <p className="text-muted-foreground text-sm">Select pieces that resonate, then build your route.</p>
        <p className="font-hand text-lg text-primary/50 mt-2">✦ tap to collect</p>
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

      <p className="text-center text-sm text-muted-foreground mb-10 max-w-md mx-auto">{modeInfo.whyCard}</p>

      {/* Artwork scattered editorial layout */}
      <div className="scattered-grid mb-8">
        {filteredArtworks.map((artwork, i) => {
          const sizePattern: Array<'sm' | 'md' | 'lg'> = ['md', 'sm', 'lg', 'sm', 'md', 'sm', 'sm', 'lg', 'md', 'sm', 'md', 'sm'];
          const size = sizePattern[i % sizePattern.length];
          return (
            <div
              key={artwork.id}
              className={`scattered-item scattered-${size}`}
              style={{ '--scatter-offset': `${((i * 17 + 5) % 30) - 15}px` } as React.CSSProperties}
            >
              <ArtworkCard
                artwork={artwork}
                isSelected={!!selectedArtworks.find(a => a.id === artwork.id)}
                onToggle={() => toggleArtwork(artwork)}
                onContinue={() => setExpandedArtwork(expandedArtwork?.id === artwork.id ? null : artwork)}
                isExpanded={expandedArtwork?.id === artwork.id}
                index={i}
                scattered
                size={size}
              />
            </div>
          );
        })}
      </div>

      {/* Expanded nearby artworks */}
      {expandedArtwork && nearbyArtworks.length > 0 && (
        <motion.div
          ref={nearbyRef}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="note-card mb-8"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="editorial-label mb-1">Similar works nearby</p>
              <h3 className="font-display text-xl font-semibold">{expandedArtwork.museum}</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Other works at this venue that match your taste.
              </p>
            </div>
            <button onClick={() => setExpandedArtwork(null)} className="text-sm text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded hover:bg-secondary">
              Close
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {nearbyArtworks.map((artwork, i) => (
              <ArtworkCard
                key={artwork.id}
                artwork={artwork}
                isSelected={!!selectedArtworks.find(a => a.id === artwork.id)}
                onToggle={() => toggleArtwork(artwork)}
                index={i}
              />
            ))}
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
          <div className="bg-foreground text-background px-5 py-3 rounded-xl shadow-xl flex items-center gap-4">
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
