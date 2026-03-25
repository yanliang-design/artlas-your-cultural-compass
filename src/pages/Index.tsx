import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import LocationPrompt from '@/components/LocationPrompt';
import { Input } from '@/components/ui/input';

const categoryCards = [
  { key: 'feeling', title: 'By Feeling', description: 'Peaceful, bold, dreamy…', emoji: '✨' },
  { key: 'theme', title: 'By Theme', description: 'Nature, mythology, identity…', emoji: '🎭' },
  { key: 'type', title: 'By Type', description: 'Painting, sculpture, photo…', emoji: '🖼️' },
];

const Index = () => {
  const navigate = useNavigate();
  const { preferences, setPreferences, location } = useApp();
  const [showLocation, setShowLocation] = useState(false);
  const [searchText, setSearchText] = useState('');

  // Reset preferences on mount (refresh or navigate back)
  useEffect(() => {
    setPreferences({ text: '', feelings: [], themes: [], types: [] });
    setSearchText('');
  }, []);

  useEffect(() => {
    if (!location) {
      const timer = setTimeout(() => setShowLocation(true), 800);
      return () => clearTimeout(timer);
    }
  }, [location]);

  const handleSearch = () => {
    if (!searchText.trim()) return;
    setPreferences({ ...preferences, text: searchText });
    navigate('/results');
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex flex-col">
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-16 sm:py-24 text-center max-w-2xl mx-auto">
        {/* Decorative */}
        <div className="mb-5 text-5xl animate-float">🗺️</div>

        <h1 className="font-hand text-4xl sm:text-5xl font-bold text-foreground mb-3 leading-tight">
          What art speaks<br />to you today?
        </h1>

        <p className="text-muted-foreground max-w-md mb-8 text-sm leading-relaxed font-body">
          Describe a mood, pick a direction — we'll find the art.
        </p>

        {/* Search field */}
        <div className="w-full max-w-lg relative mb-8">
          <div className="relative">
            <Input
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Something quiet but powerful…"
              className="pr-12 h-12 text-base bg-card border-border rounded-xl font-body"
            />
            <button
              onClick={handleSearch}
              disabled={!searchText.trim()}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg flex items-center justify-center transition-colors bg-primary text-primary-foreground disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary/90"
            >
              <Search size={16} />
            </button>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-6 font-hand">or pick a direction ↓</p>

        {/* Category cards — Feeling, Theme, Type */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-xl">
          {categoryCards.map((card, i) => (
            <button
              key={card.key}
              onClick={() => navigate(`/keywords?category=${card.key}`)}
              className={`relative p-5 rounded-xl border bg-card text-left hover-lift group transition-all hover:border-primary/30 ${
                i === 0 ? 'rotate-[-0.8deg]' : i === 1 ? 'rotate-[0.5deg]' : 'rotate-[-0.4deg]'
              } hover:rotate-0`}
            >
              <span className="text-2xl block mb-2">{card.emoji}</span>
              <h3 className="font-hand text-xl font-semibold mb-1">{card.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed font-body">{card.description}</p>
            </button>
          ))}
        </div>
      </section>

      <LocationPrompt open={showLocation} onOpenChange={setShowLocation} />
    </div>
  );
};

export default Index;
