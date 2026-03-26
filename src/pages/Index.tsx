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
      {/* Hand-drawn decorative elements */}
      <div className="absolute top-16 left-8 font-hand text-4xl text-primary/[0.08] select-none pointer-events-none hidden lg:block animate-float">✧</div>
      <div className="absolute top-[45%] right-6 font-hand text-3xl text-primary/[0.06] select-none pointer-events-none hidden lg:block" style={{ animationDelay: '1.5s' }}>～</div>
      <div className="absolute bottom-32 left-12 font-hand text-2xl text-primary/[0.07] select-none pointer-events-none hidden lg:block animate-float" style={{ animationDelay: '3s' }}>◇</div>
      <div className="absolute top-[25%] left-[15%] font-hand text-lg text-primary/[0.05] select-none pointer-events-none hidden xl:block">· · ·</div>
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
        {/* Brand logo area with decorative flourish */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="mb-4 flex flex-col items-center"
        >
          {/* Decorative compass motif */}
          <span className="text-primary/30 text-2xl tracking-[0.5em] mb-2">✦ · ✦</span>
          <span className="font-display text-2xl sm:text-3xl tracking-[0.15em] text-foreground/80 font-medium">
            Artlas
          </span>
        </motion.div>

        {/* Decorative divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="w-24 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mb-8"
        />

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-display text-[2.5rem] sm:text-5xl md:text-[3.75rem] font-semibold text-foreground mb-4 leading-[1.05] tracking-tight"
        >
          Discover Cultural<br />
          <span className="relative inline-block">
            Journeys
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
