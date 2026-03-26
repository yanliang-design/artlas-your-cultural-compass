import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import LocationPrompt from '@/components/LocationPrompt';
import { Input } from '@/components/ui/input';

const categoryCards = [
  { key: 'feeling', title: 'By Feeling', description: 'Peaceful, bold, dreamy…', emoji: '✧' },
  { key: 'theme', title: 'By Theme', description: 'Nature, mythology, identity…', emoji: '◇' },
  { key: 'type', title: 'By Type', description: 'Painting, sculpture, photo…', emoji: '○' },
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
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-20 sm:py-28 text-center max-w-2xl mx-auto">
        {/* Decorative accent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-6"
        >
          <span className="font-hand text-2xl text-primary/60 animate-gentle-pulse">~ discover ~</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="editorial-label mb-5"
        >
          Cultural Route Planner
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-display text-4xl sm:text-5xl md:text-[3.5rem] font-semibold text-foreground mb-5 leading-[1.08] tracking-tight"
        >
          What art speaks<br />to you today?
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-muted-foreground max-w-md mb-10 text-[15px] leading-relaxed"
        >
          Describe a mood, pick a direction — we'll curate the art and build your personal route.
        </motion.p>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="w-full max-w-lg relative mb-10"
        >
          <div className="relative">
            <Input
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Something quiet but powerful…"
              className="pr-12 h-12 text-[15px] bg-card border-border rounded-lg shadow-sm"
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

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="font-hand text-xl text-muted-foreground mb-8"
        >
          or pick a direction ↓
        </motion.p>

        {/* Category cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-xl">
          {categoryCards.map((card, i) => (
            <motion.button
              key={card.key}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.65 + i * 0.08 }}
              onClick={() => navigate(`/keywords?category=${card.key}`)}
              className="group relative p-5 rounded-lg border border-border bg-card text-left hover-lift transition-all hover:border-primary/30"
            >
              <span className="text-lg block mb-3 font-hand text-primary/70">{card.emoji}</span>
              <h3 className="font-display text-lg font-semibold mb-1">{card.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{card.description}</p>
              <ArrowRight size={14} className="absolute top-5 right-4 text-muted-foreground/0 group-hover:text-primary transition-all duration-300" />
            </motion.button>
          ))}
        </div>

        {/* Subtle footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-12 text-xs text-muted-foreground/60 font-hand text-base"
        >
          ✦ AI-curated routes based on your taste, time & location
        </motion.p>
      </section>

      <LocationPrompt open={showLocation} onOpenChange={setShowLocation} />
    </div>
  );
};

export default Index;
