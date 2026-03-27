import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import LocationPrompt from '@/components/LocationPrompt';
import { Input } from '@/components/ui/input';
import heroBg from '@/assets/hero-bg.png';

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
    <div className="min-h-[calc(100vh-3.5rem)] flex flex-col relative">
      {/* Corner flourishes inspired by reference */}
      <div className="absolute top-4 left-4 text-primary/[0.12] select-none pointer-events-none hidden md:block">
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5">
          <path d="M2 40 Q2 2 40 2" strokeLinecap="round" />
          <path d="M6 50 Q6 6 50 6" strokeLinecap="round" />
        </svg>
      </div>
      <div className="absolute top-4 right-4 text-primary/[0.12] select-none pointer-events-none hidden md:block" style={{ transform: 'scaleX(-1)' }}>
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5">
          <path d="M2 40 Q2 2 40 2" strokeLinecap="round" />
          <path d="M6 50 Q6 6 50 6" strokeLinecap="round" />
        </svg>
      </div>
      {/* Subtle floating accents */}
      <div className="absolute top-[25%] left-[10%] font-hand text-lg text-primary/[0.06] select-none pointer-events-none hidden xl:block">handn</div>
      <div className="absolute top-[20%] right-[8%] font-hand text-lg text-primary/[0.06] select-none pointer-events-none hidden xl:block">notes</div>
      <div className="absolute bottom-32 left-12 font-hand text-2xl text-primary/[0.07] select-none pointer-events-none hidden lg:block animate-float" style={{ animationDelay: '3s' }}>◇</div>
      <div className="absolute bottom-[20%] right-[12%] font-hand text-xl text-primary/[0.06] select-none pointer-events-none hidden xl:block">✦</div>

      {/* Hero background illustration */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-center bg-cover bg-no-repeat opacity-70"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/40 to-background/95" />
      </div>

      <section className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-20 sm:py-28 text-center max-w-2xl mx-auto">
        {/* Brand logo area matching reference */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="mb-6 flex flex-col items-center"
        >
          {/* Large Artlas wordmark with compass star */}
          <div className="relative inline-flex items-baseline gap-1">
            <span className="font-display text-5xl sm:text-6xl md:text-7xl tracking-[0.04em] text-foreground/85 font-medium">
              Artlas
            </span>
            <span className="text-primary/50 text-xl sm:text-2xl ml-1">✦</span>
          </div>
          {/* "reimagined" handwritten script */}
          <span className="font-hand text-xl sm:text-2xl text-primary/40 -mt-1 tracking-wide italic">
            reimagined
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-display text-[2rem] sm:text-4xl md:text-5xl font-semibold text-foreground mb-4 leading-[1.1] tracking-tight"
        >
          Discover Cultural Journeys,<br />
          <span className="relative inline-block">
            Reimagined
            <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-muted-foreground max-w-md mb-3 text-[15px] leading-relaxed"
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

        {/* Direction prompt with decorative arrows */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="w-8 h-px bg-border" />
          <span className="font-hand text-lg text-muted-foreground">or pick a direction</span>
          <span className="w-8 h-px bg-border" />
        </motion.div>

        {/* Category cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-xl">
          {categoryCards.map((card, i) => (
            <motion.button
              key={card.key}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.65 + i * 0.08 }}
              onClick={() => navigate(`/keywords?category=${card.key}`)}
              className="group relative p-5 rounded-lg border border-border bg-card/80 backdrop-blur-sm text-left hover-lift transition-all hover:border-primary/30"
            >
              <span className="text-lg block mb-3 font-hand text-primary/70">{card.emoji}</span>
              <h3 className="font-display text-lg font-semibold mb-1">{card.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{card.description}</p>
              <ArrowRight size={14} className="absolute top-5 right-4 text-muted-foreground/0 group-hover:text-primary transition-all duration-300" />
            </motion.button>
          ))}
        </div>

        {/* Footer note with decorative flourish */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-14 flex flex-col items-center gap-2"
        >
          <span className="text-primary/20 text-xs tracking-[0.4em]">· · ·</span>
        </motion.div>
      </section>

      <LocationPrompt open={showLocation} onOpenChange={setShowLocation} />
    </div>
  );
};

export default Index;
