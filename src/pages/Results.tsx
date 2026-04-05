import { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { allArtworks, modeDescriptions } from '@/data/mockData';
import { getArtworksByCity, debugLocationFilter } from '@/lib/locationFilter';
import ArtworkCard from '@/components/ArtworkCard';
import type { Artwork } from '@/data/mockData';
import resultsBg from '@/assets/results-bg.png';

type Mode = 'precise' | 'balanced' | 'stretch';

const Results = () => {
  const navigate = useNavigate();
  const { selectedArtworks, toggleArtwork, selectedCity } = useApp();
  const [mode, setMode] = useState<Mode>('precise');
  const [expandedArtwork, setExpandedArtwork] = useState<Artwork | null>(null);
  const nearbyRef = useRef<HTMLDivElement>(null);

  // Filter artworks by selected city; fall back to all if no city selected
  const cityArtworks = useMemo(() => {
    if (!selectedCity) return allArtworks;
    debugLocationFilter(selectedCity);
    const filtered = getArtworksByCity(selectedCity);
    return filtered.length > 0 ? filtered : [];
  }, [selectedCity]);

  const filteredArtworks = cityArtworks.filter(a => a.mode === mode);
  const modeInfo = modeDescriptions[mode];

  const nearbyArtworks = expandedArtwork
    ? cityArtworks.filter(a => a.museum === expandedArtwork.museum && a.id !== expandedArtwork.id).slice(0, 4)
    : [];

  useEffect(() => {
    if (expandedArtwork && nearbyRef.current) {
      setTimeout(() => nearbyRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    }
  }, [expandedArtwork]);

  return (
    <div className="min-h-[calc(100vh-3.5rem)] relative pb-32 overflow-x-hidden">
      {/* Watercolor gallery background */}
      <div className="absolute inset-0 z-0">
        <img src={resultsBg} alt="" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-background/70" />
      </div>

      <div className="relative z-10 px-6 sm:px-8 lg:px-12 py-8 max-w-6xl mx-auto">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors text-sm">
          <ArrowLeft size={14} /> Back
        </button>

        {/* Hero header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center mb-8"
        >
          <span className="font-hand text-base text-muted-foreground italic">~ curated for you ~</span>
          <h1 className="font-display text-3xl md:text-5xl font-semibold mb-2 tracking-tight text-foreground">Your art awaits</h1>
          {selectedCity && (
            <p className="text-muted-foreground text-sm flex items-center justify-center gap-1">
              <MapPin size={12} /> Curated for <span className="font-medium text-foreground">{selectedCity}</span>
            </p>
          )}
          {!selectedCity && <p className="text-muted-foreground text-sm">Hover to explore, tap to collect.</p>}
        </motion.div>

        {/* Mode switcher */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex justify-center mb-4"
        >
          <div className="inline-flex bg-secondary/80 rounded-lg p-0.5 backdrop-blur-sm border border-border/50">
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

        <p className="text-center text-sm text-muted-foreground mb-10 max-w-lg mx-auto leading-relaxed">{modeInfo.whyCard}</p>

        {/* Card grid */}
        {filteredArtworks.length > 0 ? (
          <div className="results-card-grid mb-10">
            {filteredArtworks.map((artwork, i) => (
              <div key={artwork.id} className="results-card-item">
                <ArtworkCard
                  artwork={artwork}
                  isSelected={!!selectedArtworks.find(a => a.id === artwork.id)}
                  onToggle={() => toggleArtwork(artwork)}
                  onContinue={() => setExpandedArtwork(expandedArtwork?.id === artwork.id ? null : artwork)}
                  isExpanded={expandedArtwork?.id === artwork.id}
                  index={i}
                  scattered
                  size="md"
                  rotation={[-1.5, 1.2, -2, 2, -0.8, 0.7, 1, -1.5, 2, -0.5, 1.5, -1][i % 12]}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="font-hand text-xl text-muted-foreground/60 mb-2">~ nothing here yet ~</p>
            <p className="text-sm text-muted-foreground">
              {selectedCity
                ? `No artworks found in ${selectedCity}. Try another city.`
                : 'Select a location to discover artworks.'}
            </p>
            <button
              onClick={() => navigate('/')}
              className="mt-4 text-sm text-primary hover:text-primary/80 transition-colors"
            >
              ← Choose a different city
            </button>
          </div>
        )}

        {/* Similar works nearby */}
        {expandedArtwork && nearbyArtworks.length > 0 && (
          <motion.div
            ref={nearbyRef}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            className="mb-10"
          >
            <div className="flex justify-center mb-4">
              <div className="w-px h-8 bg-gradient-to-b from-transparent via-border to-border" />
            </div>

            <div className="relative">
              <div className="flex items-center gap-3 mb-5">
                <span className="editorial-label">Similar works nearby</span>
                <span className="flex-1 h-px bg-border" />
                <button onClick={() => setExpandedArtwork(null)} className="text-[10px] text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider font-medium">
                  Close
                </button>
              </div>

              <p className="text-xs text-muted-foreground mb-5 max-w-sm">
                More works at <span className="font-medium text-foreground">{expandedArtwork.museum}</span> that match your taste.
              </p>

              <div className="results-card-grid">
                {nearbyArtworks.map((artwork, i) => {
                  const nearbyRotations = [1.5, -2, 1, -1.5];
                  return (
                    <div
                      key={artwork.id}
                      className="results-card-item"
                    >
                      <ArtworkCard
                        artwork={artwork}
                        isSelected={!!selectedArtworks.find(a => a.id === artwork.id)}
                        onToggle={() => toggleArtwork(artwork)}
                        onContinue={() => setExpandedArtwork(expandedArtwork?.id === artwork.id ? null : artwork)}
                        isExpanded={expandedArtwork?.id === artwork.id}
                        index={i}
                        scattered
                        size="md"
                        rotation={nearbyRotations[i] || 0}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Floating selection bar — outside overflow container */}
      {selectedArtworks.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4"
        >
          <div className="bg-card/95 backdrop-blur-md text-foreground px-6 py-3.5 rounded-xl shadow-lg border border-border/50 flex items-center gap-4">
            <span className="text-sm font-medium">
              {selectedArtworks.length} {selectedArtworks.length === 1 ? 'artwork' : 'artworks'} collected
            </span>
            <button
              onClick={() => navigate('/route')}
              className="bg-primary text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-1.5"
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
