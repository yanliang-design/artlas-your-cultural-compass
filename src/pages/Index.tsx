import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import LocationPrompt from '@/components/LocationPrompt';
import { Input } from '@/components/ui/input';

const categoryCards = [
  { key: 'feeling', title: 'By Feeling', description: 'Peaceful, bold, dreamy…', icon: '◐' },
  { key: 'theme', title: 'By Theme', description: 'Nature, mythology, identity…', icon: '◑' },
  { key: 'type', title: 'By Medium', description: 'Painting, sculpture, installation…', icon: '◒' },
];

const Index = () => {
  const navigate = useNavigate();
  const { preferences, setPreferences, location } = useApp();
  const [showLocation, setShowLocation] = useState(false);
  const [searchText, setSearchText] = useState(preferences.text);

  useEffect(() => {
    if (!location) {
      const timer = setTimeout(() => setShowLocation(true), 800);
      return () => clearTimeout(timer);
    }
  }, [location]);

  const handleSearch = () => {
    if (!searchText.trim() && !hasKeywords) return;
    setPreferences({ ...preferences, text: searchText });
    navigate('/results');
  };

  const hasKeywords = preferences.feelings.length > 0 || preferences.themes.length > 0 || preferences.types.length > 0;
  const keywordCount = preferences.feelings.length + preferences.themes.length + preferences.types.length;

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex flex-col">
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-16 sm:py-24 text-center max-w-2xl mx-auto">
        <p className="editorial-label mb-6">Cultural Route Planner</p>

        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-foreground mb-4 leading-[1.1] tracking-tight">
          What kind of art<br />are you looking for?
        </h1>

        <p className="text-muted-foreground max-w-md mb-10 text-base leading-relaxed">
          Describe a mood, a subject, or an idea — we'll build a route worth&nbsp;following.
        </p>

        {/* Search */}
        <div className="w-full max-w-lg relative mb-4">
          <div className="relative">
            <Input
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Something quiet but powerful…"
              className="pr-12 h-12 text-base bg-card border-border rounded-lg"
            />
            <button
              onClick={handleSearch}
              disabled={!searchText.trim() && !hasKeywords}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-md flex items-center justify-center transition-colors bg-primary text-primary-foreground disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary/90"
            >
              <Search size={16} />
            </button>
          </div>
        </div>

        {/* Selected keywords */}
        {hasKeywords && (
          <div className="flex flex-wrap gap-1.5 mb-4 justify-center animate-fade-in">
            {[...preferences.feelings, ...preferences.themes, ...preferences.types].map(kw => (
              <span key={kw} className="text-xs bg-primary text-primary-foreground px-2.5 py-1 rounded-full font-medium">
                {kw}
              </span>
            ))}
            <span className="text-xs text-muted-foreground self-center ml-1">
              {keywordCount} selected
            </span>
          </div>
        )}

        <p className="text-sm text-muted-foreground mb-8">or start from a direction —</p>

        {/* Category cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-lg">
          {categoryCards.map((card) => {
            const counts: Record<string, number> = {
              feeling: preferences.feelings.length,
              theme: preferences.themes.length,
              type: preferences.types.length,
            };
            return (
              <button
                key={card.key}
                onClick={() => navigate(`/keywords?category=${card.key}`)}
                className="p-4 rounded-lg border border-border bg-card text-left hover-lift group transition-colors hover:border-primary/30"
              >
                <span className="text-lg text-muted-foreground block mb-2 font-display">{card.icon}</span>
                <h3 className="font-display text-base font-semibold mb-0.5">{card.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{card.description}</p>
                {counts[card.key] > 0 && (
                  <p className="text-xs text-primary mt-2 font-medium">{counts[card.key]} selected</p>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <LocationPrompt open={showLocation} onOpenChange={setShowLocation} />
    </div>
  );
};

export default Index;
