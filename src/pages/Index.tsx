import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import LocationPrompt from '@/components/LocationPrompt';
import { Input } from '@/components/ui/input';
import heroBg from '@/assets/hero-bg.png';
import iconFeeling from '@/assets/icon-feeling.png';
import iconTheme from '@/assets/icon-theme.png';
import iconType from '@/assets/icon-type.png';

const categoryCards = [
  { key: 'feeling', title: 'By Feeling', description: 'Peaceful, bold, dreamy…', icon: iconFeeling },
  { key: 'theme', title: 'By Theme', description: 'Nature, mythology, identity…', icon: iconTheme },
  { key: 'type', title: 'By Type', description: 'Painting, sculpture, photo…', icon: iconType },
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
    <div className="min-h-[calc(100vh-3.5rem)] flex flex-col relative overflow-hidden">
      {/* Full-bleed background illustration */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-center bg-cover bg-no-repeat"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        {/* Soft fade at top and bottom for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background/80" />
      </div>

      <section className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-20 sm:py-28 text-center max-w-2xl mx-auto">
        {/* Diamond decorations */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-3 flex items-center gap-3"
        >
          <span className="text-primary/40 text-sm">◆</span>
          <span className="text-primary/50 text-lg">◆</span>
          <span className="text-primary/40 text-sm">◆</span>
        </motion.div>

        {/* Artlas wordmark */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-hand text-4xl sm:text-5xl text-foreground/80 tracking-[0.08em] mb-8"
        >
          Artlas
        </motion.h2>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-display text-[2.5rem] sm:text-5xl md:text-6xl font-semibold text-foreground leading-[1.08] tracking-tight mb-5"
        >
          Discover Cultural<br />Journeys
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-muted-foreground max-w-md mb-3 text-base sm:text-lg leading-relaxed"
        >
          AI-curated itineraries shaped by your taste, time & location
        </motion.p>

        {/* Handwritten accent */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="font-hand text-lg text-primary/40 mb-10"
        >
          ~ begin here ~
        </motion.p>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="w-full max-w-lg relative mb-10"
        >
          <div className="relative">
            <Input
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Something quiet but powerful…"
              className="pr-12 h-12 text-[15px] bg-card/90 backdrop-blur-sm border-border rounded-lg shadow-sm"
            />
            <button
              onClick={handleSearch}
              disabled={!searchText.trim()}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-md flex items-center justify-center transition-all bg-primary text-primary-foreground disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary/90"
            >
              <Search size={16} />
            </button>
          </div>
        </motion.div>

        {/* Direction prompt */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mb-8"
        >
          <span className="font-hand text-lg text-muted-foreground italic">or pick a direction</span>
        </motion.div>

        {/* Category cards with watercolor icons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 w-full max-w-xl">
          {categoryCards.map((card, i) => (
            <motion.button
              key={card.key}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.65 + i * 0.08 }}
              onClick={() => navigate(`/keywords?category=${card.key}`)}
              className="group relative p-5 pb-4 rounded-xl border border-border bg-card/85 backdrop-blur-sm text-left hover-lift transition-all hover:border-primary/30 hover:shadow-md"
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-lg overflow-hidden">
                <img src={card.icon} alt={card.title} className="w-full h-full object-contain" />
              </div>
              <h3 className="font-display text-base font-semibold mb-0.5">{card.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{card.description}</p>
              <ArrowRight size={14} className="absolute top-4 right-4 text-muted-foreground/0 group-hover:text-primary transition-all duration-300" />
            </motion.button>
          ))}
        </div>
      </section>

      <LocationPrompt open={showLocation} onOpenChange={setShowLocation} />
    </div>
  );
};

export default Index;
