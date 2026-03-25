import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import LocationPrompt from '@/components/LocationPrompt';
import { Input } from '@/components/ui/input';

const categoryCards = [
  { key: 'feeling', title: 'By Feeling', description: 'Peaceful, bold, dreamy…', emoji: '✦' },
  { key: 'theme', title: 'By Theme', description: 'Nature, mythology, identity…', emoji: '◎' },
];

const Index = () => {
  const navigate = useNavigate();
  const { preferences, setPreferences, location } = useApp();
  const [showLocation, setShowLocation] = useState(false);
  const [searchText, setSearchText] = useState(preferences.text);

  useEffect(() => {
    setSearchText(preferences.text);
  }, [preferences.text]);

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

  const hasKeywords = preferences.feelings.length > 0 || preferences.themes.length > 0;

  const selectedKeywordsByCategory = [
    { label: 'Feeling', items: preferences.feelings, key: 'feeling' },
    { label: 'Theme', items: preferences.themes, key: 'theme' },
  ].filter(c => c.items.length > 0);

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex flex-col">
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-16 sm:py-24 text-center max-w-2xl mx-auto">
        {/* Decorative doodle */}
        <div className="mb-6 text-4xl animate-float">🗺️</div>

        <h1 className="font-hand text-5xl sm:text-6xl md:text-7xl font-bold text-foreground mb-3 leading-[1.05]">
          What art speaks<br />to you today?
        </h1>

        <p className="text-muted-foreground max-w-md mb-10 text-sm leading-relaxed font-body">
          Describe a mood, pick a direction — we'll find the art.
        </p>

        {/* Search field */}
        <div className="w-full max-w-lg relative mb-6">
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
              disabled={!searchText.trim() && !hasKeywords}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg flex items-center justify-center transition-colors bg-primary text-primary-foreground disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary/90"
            >
              <Search size={16} />
            </button>
          </div>
        </div>

        {/* Previously selected keywords */}
        {hasKeywords && (
          <div className="w-full max-w-lg mb-6 animate-fade-in">
            <div className="space-y-2">
              {selectedKeywordsByCategory.map(cat => (
                <div key={cat.key} className="flex flex-wrap items-center gap-1.5">
                  <span className="editorial-label mr-1">{cat.label}</span>
                  {cat.items.map(kw => (
                    <span key={kw} className="text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-full font-medium border border-primary/15 font-hand text-sm">
                      {kw}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        <p className="text-xs text-muted-foreground mb-6 font-hand text-base">or pick a direction ↓</p>

        {/* Category cards — only Feeling & Theme */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md">
          {categoryCards.map((card, i) => {
            const counts: Record<string, number> = {
              feeling: preferences.feelings.length,
              theme: preferences.themes.length,
            };
            return (
              <button
                key={card.key}
                onClick={() => navigate(`/keywords?category=${card.key}`)}
                className={`relative p-5 rounded-xl border bg-card text-left hover-lift group transition-all hover:border-primary/30 ${
                  i === 0 ? 'rotate-[-0.5deg]' : 'rotate-[0.5deg]'
                } hover:rotate-0`}
              >
                <span className="text-2xl block mb-2">{card.emoji}</span>
                <h3 className="font-hand text-xl font-semibold mb-1">{card.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed font-body">{card.description}</p>
                {counts[card.key] > 0 && (
                  <p className="text-xs text-primary mt-2 font-hand text-sm">{counts[card.key]} picked ✓</p>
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
