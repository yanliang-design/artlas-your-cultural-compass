import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import LocationPrompt from '@/components/LocationPrompt';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const categoryCards = [
  { key: 'feeling', title: 'Feeling', emoji: '💭', description: 'How do you want art to make you feel?', border: 'border-primary' },
  { key: 'theme', title: 'Theme', emoji: '🎭', description: 'What stories or subjects interest you?', border: 'border-secondary' },
  { key: 'type', title: 'Type', emoji: '🖼️', description: 'What kind of art excites you?', border: 'border-accent' },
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
    setPreferences({ ...preferences, text: searchText });
    navigate('/results');
  };

  const hasKeywords = preferences.feelings.length > 0 || preferences.themes.length > 0 || preferences.types.length > 0;
  const keywordCount = preferences.feelings.length + preferences.themes.length + preferences.types.length;

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col">
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-12 sm:py-16 text-center">
        {/* Stamp */}
        <div className="stamp mb-8 animate-stamp">est. 2025</div>

        <h1 className="font-handwritten text-5xl sm:text-6xl md:text-7xl font-bold text-foreground mb-4 leading-tight">
          Where does your<br />curiosity wander?
        </h1>

        <p className="text-muted-foreground max-w-lg mb-10 text-base sm:text-lg">
          Tell us what moves you, and we'll craft a cultural route
          worth remembering. No expertise needed — just curiosity.
        </p>

        {/* Search */}
        <div className="w-full max-w-xl relative mb-6">
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="I'm in the mood for something quiet but powerful..."
              className="pl-11 pr-4 h-14 text-base bg-card border-border rounded-xl shadow-sm"
            />
          </div>
        </div>

        {/* Selected keywords */}
        {hasKeywords && (
          <div className="flex flex-wrap gap-2 mb-6 justify-center animate-fade-in">
            {[...preferences.feelings, ...preferences.themes, ...preferences.types].map(kw => (
              <span key={kw} className="text-xs bg-primary text-primary-foreground px-3 py-1 rounded-full font-medium">
                {kw}
              </span>
            ))}
          </div>
        )}

        <Button
          onClick={handleSearch}
          className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 h-12 text-base rounded-xl font-medium"
          disabled={!searchText.trim() && !hasKeywords}
        >
          <Sparkles size={16} className="mr-2" />
          Discover art for me
        </Button>

        {/* Category cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-16 w-full max-w-2xl">
          {categoryCards.map((card, i) => {
            const counts: Record<string, number> = {
              feeling: preferences.feelings.length,
              theme: preferences.themes.length,
              type: preferences.types.length,
            };
            return (
              <button
                key={card.key}
                onClick={() => navigate(`/keywords?category=${card.key}`)}
                className={`p-6 rounded-xl border-2 border-dashed ${card.border} bg-card text-left hover-lift group`}
                style={{ transform: `rotate(${[-1.5, 0.8, -0.5][i]}deg)` }}
              >
                <span className="text-3xl mb-3 block">{card.emoji}</span>
                <h3 className="font-handwritten text-2xl font-semibold mb-1">{card.title}</h3>
                <p className="text-sm text-muted-foreground">{card.description}</p>
                {counts[card.key] > 0 && (
                  <p className="text-xs text-primary mt-2 font-medium">{counts[card.key]} selected</p>
                )}
              </button>
            );
          })}
        </div>

        {/* Decorative */}
        <div className="mt-12 font-handwritten text-muted-foreground text-lg flex gap-6 opacity-60">
          <span style={{ transform: 'rotate(-3deg)', display: 'inline-block' }}>✦ museums</span>
          <span style={{ transform: 'rotate(2deg)', display: 'inline-block' }}>✦ galleries</span>
          <span style={{ transform: 'rotate(-1deg)', display: 'inline-block' }}>✦ hidden gems</span>
        </div>
      </section>

      <LocationPrompt open={showLocation} onOpenChange={setShowLocation} />
    </div>
  );
};

export default Index;
