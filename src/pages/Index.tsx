import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import LocationPrompt from '@/components/LocationPrompt';
import { Input } from '@/components/ui/input';

const categoryCards = [
  { key: 'feeling', title: 'By Feeling', description: 'Peaceful, bold, dreamy…', icon: '✦' },
  { key: 'theme', title: 'By Theme', description: 'Nature, mythology, identity…', icon: '◈' },
  { key: 'type', title: 'By Type', description: 'Painting, sculpture, photo…', icon: '◎' },
];

const Index = () => {
  const navigate = useNavigate();
  const { preferences, setPreferences, location } = useApp();
  const [showLocation, setShowLocation] = useState(false);
  const [searchText, setSearchText] = useState('');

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
      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-20 sm:py-28 text-center max-w-2xl mx-auto">
        <p className="editorial-label mb-6 animate-fade-in">Cultural Discovery</p>

        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-foreground mb-4 leading-[1.1] tracking-tight animate-fade-in">
          What art speaks<br />to you today?
        </h1>

        <p className="text-muted-foreground max-w-md mb-10 text-[15px] leading-relaxed animate-fade-in" style={{ animationDelay: '80ms' }}>
          Describe a mood, pick a direction — we'll curate the art and build your route.
        </p>

        {/* Search */}
        <div className="w-full max-w-lg relative mb-10 animate-fade-in" style={{ animationDelay: '120ms' }}>
          <div className="relative">
            <Input
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Something quiet but powerful…"
              className="pr-12 h-12 text-[15px] bg-card border-border rounded-lg"
            />
            <button
              onClick={handleSearch}
              disabled={!searchText.trim()}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-md flex items-center justify-center transition-colors bg-primary text-primary-foreground disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary/90"
            >
              <Search size={16} />
            </button>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-8 font-accent text-lg animate-fade-in" style={{ animationDelay: '160ms' }}>
          or pick a direction
        </p>

        {/* Category cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-xl animate-fade-in" style={{ animationDelay: '200ms' }}>
          {categoryCards.map((card) => (
            <button
              key={card.key}
              onClick={() => navigate(`/keywords?category=${card.key}`)}
              className="group relative p-5 rounded-lg border border-border bg-card text-left hover-lift transition-all hover:border-primary/30"
            >
              <span className="text-muted-foreground text-lg block mb-3 font-display">{card.icon}</span>
              <h3 className="font-display text-lg font-semibold mb-1">{card.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{card.description}</p>
              <ArrowRight size={14} className="absolute top-5 right-4 text-muted-foreground/0 group-hover:text-muted-foreground transition-all" />
            </button>
          ))}
        </div>
      </section>

      <LocationPrompt open={showLocation} onOpenChange={setShowLocation} />
    </div>
  );
};

export default Index;
