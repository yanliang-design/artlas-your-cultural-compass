import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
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

  // Scroll to nearby section when expanded
  useEffect(() => {
    if (expandedArtwork && nearbyRef.current) {
      setTimeout(() => nearbyRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    }
  }, [expandedArtwork]);

  return (
    <div className="min-h-[calc(100vh-3.5rem)] px-4 py-8 max-w-6xl mx-auto pb-32">
      <button onClick={() => navigate('/')} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors text-sm">
        <ArrowLeft size={14} /> Back
      </button>

      <div className="max-w-2xl mx-auto text-center mb-8">
        <p className="editorial-label mb-3">Recommendations</p>
        <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2">Your art awaits</h1>
        <p className="text-muted-foreground text-sm">Select pieces to build a route.</p>
      </div>

      {/* Mode switcher */}
      <div className="flex justify-center mb-6">
        <div className="inline-flex border-b border-border">
          {(['precise', 'balanced', 'stretch'] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => { setMode(m); setExpandedArtwork(null); }}
              className={`px-5 py-2.5 text-sm font-medium transition-all border-b-2 -mb-px ${
                mode === m
                  ? 'border-primary text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {modeDescriptions[m].title}
            </button>
          ))}
        </div>
      </div>

      {/* Mode description */}
      <div className="max-w-lg mx-auto mb-10 text-center">
        <p className="text-sm text-muted-foreground leading-relaxed">{modeInfo.whyCard}</p>
      </div>

      {/* Artwork grid — playful collage rhythm */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
        {filteredArtworks.map((artwork, i) => (
          <div key={artwork.id} className="animate-fade-in" style={{ animationDelay: `${i * 40}ms` }}>
            <ArtworkCard
              artwork={artwork}
              isSelected={!!selectedArtworks.find(a => a.id === artwork.id)}
              onToggle={() => toggleArtwork(artwork)}
              onContinue={() => setExpandedArtwork(expandedArtwork?.id === artwork.id ? null : artwork)}
              isExpanded={expandedArtwork?.id === artwork.id}
              index={i}
            />
          </div>
        ))}
      </div>

      {/* Expanded nearby artworks — appears as a clear section below the grid */}
      {expandedArtwork && nearbyArtworks.length > 0 && (
        <div ref={nearbyRef} className="animate-fade-in bg-secondary/40 rounded-lg p-6 border border-border mb-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="editorial-label mb-1">Similar works nearby</p>
              <h3 className="font-display text-xl font-semibold">{expandedArtwork.museum}</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Other works at this venue that match your taste — add them to your route.
              </p>
            </div>
            <button onClick={() => setExpandedArtwork(null)} className="text-sm text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded hover:bg-secondary">
              Close ×
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
        </div>
      )}

      {/* Floating selection bar — centered */}
      {selectedArtworks.length > 0 && (
        <div className="fixed bottom-6 left-0 right-0 flex justify-center z-50 animate-fade-in px-4">
          <div className="bg-foreground text-background px-5 py-3 rounded-lg shadow-lg flex items-center gap-4">
            <span className="text-sm font-medium">
              {selectedArtworks.length} {selectedArtworks.length === 1 ? 'artwork' : 'artworks'} selected
            </span>
            <button
              onClick={() => navigate('/route')}
              className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-1.5"
            >
              Plan my route <ArrowRight size={13} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Results;
