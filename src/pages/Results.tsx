import { useState } from 'react';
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

  const filteredArtworks = allArtworks.filter(a => a.mode === mode);
  const modeInfo = modeDescriptions[mode];

  const nearbyArtworks = expandedArtwork
    ? allArtworks.filter(a => a.museum === expandedArtwork.museum && a.id !== expandedArtwork.id)
    : [];

  return (
    <div className="min-h-[calc(100vh-4rem)] px-4 py-8 max-w-6xl mx-auto pb-32">
      <button onClick={() => navigate('/')} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
        <ArrowLeft size={16} /> Back to search
      </button>

      <div className="text-center mb-8">
        <h1 className="font-handwritten text-4xl md:text-5xl font-bold mb-2">Your art awaits ✦</h1>
        <p className="text-muted-foreground">We found some beautiful things based on your taste.</p>
      </div>

      {/* Mode switcher */}
      <div className="flex justify-center mb-8">
        <div className="bg-card rounded-full p-1.5 border border-border inline-flex gap-1">
          {(['precise', 'balanced', 'stretch'] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-4 sm:px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                mode === m
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {modeDescriptions[m].emoji} {modeDescriptions[m].title}
            </button>
          ))}
        </div>
      </div>

      {/* Why card */}
      <div className="max-w-xl mx-auto mb-10 bg-card border-2 border-dashed border-border rounded-xl p-5 text-center relative">
        <div className="absolute -top-2.5 left-1/2 w-14 h-5 tape-strip rounded-sm" style={{ transform: 'translateX(-50%) rotate(1deg)' }} />
        <h3 className="font-handwritten text-xl mb-2 text-primary">{modeInfo.emoji} {modeInfo.title} mode</h3>
        <p className="text-sm text-muted-foreground">{modeInfo.whyCard}</p>
      </div>

      {/* Artwork grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {filteredArtworks.map((artwork, i) => (
          <div key={artwork.id} className="animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
            <ArtworkCard
              artwork={artwork}
              isSelected={!!selectedArtworks.find(a => a.id === artwork.id)}
              onToggle={() => toggleArtwork(artwork)}
              onContinue={() => setExpandedArtwork(artwork)}
              index={i}
            />
          </div>
        ))}
      </div>

      {/* Expanded nearby artworks */}
      {expandedArtwork && nearbyArtworks.length > 0 && (
        <div className="animate-fade-in paper-bg rounded-2xl p-6 dashed-warm mb-8">
          <h3 className="font-handwritten text-2xl mb-1">More at {expandedArtwork.museum}</h3>
          <p className="text-sm text-muted-foreground mb-4">Other gems nearby worth adding to your route.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
          <button onClick={() => setExpandedArtwork(null)} className="mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors">
            Close ×
          </button>
        </div>
      )}

      {/* Floating selection bar - centered */}
      {selectedArtworks.length > 0 && (
        <div className="fixed bottom-6 left-0 right-0 flex justify-center z-50 animate-fade-in px-4">
          <div className="bg-foreground text-background px-6 py-3 rounded-full shadow-lg flex items-center gap-4">
            <span className="font-handwritten text-lg">
              {selectedArtworks.length} {selectedArtworks.length === 1 ? 'artwork' : 'artworks'} selected
            </span>
            <button
              onClick={() => navigate('/route')}
              className="bg-primary text-primary-foreground px-5 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-opacity flex items-center gap-1"
            >
              Plan my route <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Results;
