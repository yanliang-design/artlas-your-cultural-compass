import { useState, useMemo, useEffect } from 'react';
import SafeImage from '@/components/SafeImage';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, Download, Share2, Heart, Eye, Footprints, Train, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { generateRoutePDF } from '@/lib/generatePDF';
import ShareModal from '@/components/ShareModal';
import routeBg from '@/assets/route-bg.png';
import type { SavedRoute } from '@/data/mockData';

const durations = [
  { key: '1h', label: '1 hour' },
  { key: '2-3h', label: '2–3 hours' },
  { key: 'half', label: 'Half day' },
  { key: 'full', label: 'Full day' },
];

const dwellTimes: Record<string, string> = { '1h': '45 min', '2-3h': '50 min', 'half': '40 min', 'full': '35 min' };

const RoutePage = () => {
  const navigate = useNavigate();
  const { selectedArtworks, saveRoute, clearSelection, selectedCity } = useApp();
  const { toast } = useToast();
  const [selectedDuration, setSelectedDuration] = useState('2-3h');
  const [saved, setSaved] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const museumGroups = useMemo(() => {
    const groups: Record<string, typeof selectedArtworks> = {};
    selectedArtworks.forEach(a => {
      if (!groups[a.museum]) groups[a.museum] = [];
      groups[a.museum].push(a);
    });
    return Object.entries(groups);
  }, [selectedArtworks]);

  const maxStops = selectedDuration === '1h' ? 1 : selectedDuration === '2-3h' ? 2 : selectedDuration === 'half' ? 3 : museumGroups.length;
  const routeStops = museumGroups.slice(0, maxStops);
  const totalArtworks = routeStops.reduce((sum, [, arts]) => sum + arts.length, 0);

  const buildRoute = (): SavedRoute => ({
    id: Date.now().toString(),
    name: `Art Route — ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`,
    duration: durations.find(d => d.key === selectedDuration)?.label || '1 hour',
    city: selectedCity || 'Unknown',
    stops: routeStops.map(([museum, artworks]) => ({
      museum,
      address: artworks[0].museumAddress,
      artworks,
      dwellTime: dwellTimes[selectedDuration],
    })),
    transport: routeStops.slice(1).map((_, i) => ({
      method: i % 2 === 0 ? 'Walk' : 'Subway',
      duration: `${8 + i * 5} min`,
      description: 'Head south along 5th Avenue',
    })),
    createdAt: new Date().toISOString(),
  });

  const handleSave = () => {
    saveRoute(buildRoute());
    setSaved(true);
    toast({ title: 'Route saved ✦', description: 'Find it in your saved routes.' });
  };

  const handleDownload = () => {
    try {
      generateRoutePDF(buildRoute(), selectedDuration);
      toast({ title: 'PDF downloaded', description: 'Your itinerary is ready.' });
    } catch {
      toast({ title: 'Download failed', description: 'Please try again.' });
    }
  };

  if (selectedArtworks.length === 0) {
    return (
      <div className="min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center px-4 text-center">
        <h1 className="font-display text-2xl font-semibold mb-3">No artworks selected</h1>
        <p className="text-muted-foreground mb-6 text-sm">Go back and pick art that interests you.</p>
        <Button onClick={() => navigate('/results')}>Discover artworks</Button>
      </div>
    );
  }

  let currentMinutes = 10 * 60;
  const route = buildRoute();
  const dateStr = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div className="min-h-[calc(100vh-3.5rem)] relative">
      {/* Background illustration */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 bg-top bg-cover bg-no-repeat opacity-35"
          style={{ backgroundImage: `url(${routeBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/70 to-background" />
      </div>

      {/* Hand-drawn decorations */}
      <div className="absolute top-24 left-6 font-hand text-3xl text-primary/[0.12] select-none pointer-events-none hidden lg:block animate-float">✦</div>
      <div className="absolute top-[30%] right-10 font-hand text-2xl text-primary/[0.08] select-none pointer-events-none hidden lg:block">～✧</div>
      <div className="absolute top-[55%] left-10 font-hand text-xl text-primary/[0.1] select-none pointer-events-none hidden lg:block animate-float" style={{ animationDelay: '2s' }}>◇</div>
      <div className="absolute top-[75%] right-8 font-hand text-lg text-primary/[0.07] select-none pointer-events-none hidden lg:block">· · ·</div>

      {/* Cover section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 px-4 pt-8 pb-12 max-w-4xl mx-auto"
      >
        <button onClick={() => navigate('/results')} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-10 transition-colors text-sm">
          <ArrowLeft size={14} /> Back to artworks
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-center mb-8"
        >
          <p className="font-hand text-xl text-primary/50 mb-3">✦ your itinerary</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold mb-3 tracking-tight leading-[1.1]">
            My Cultural Route
          </h1>
          <p className="text-muted-foreground text-sm">{dateStr}</p>
        </motion.div>

        {/* Artwork preview strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex justify-center gap-2 mb-8"
        >
          {selectedArtworks.slice(0, 5).map((art, i) => (
            <div
              key={art.id}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg overflow-hidden border-2 border-card shadow-sm"
              style={{ transform: `rotate(${(i - 2) * 3}deg)` }}
            >
              <SafeImage src={art.image} alt={art.title} className="w-full h-full object-cover" />
            </div>
          ))}
          {selectedArtworks.length > 5 && (
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg bg-secondary flex items-center justify-center text-sm text-muted-foreground font-medium border border-border">
              +{selectedArtworks.length - 5}
            </div>
          )}
        </motion.div>

        {/* Duration tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex justify-center mb-6"
        >
          <div className="flex gap-1 bg-secondary rounded-lg p-0.5 shadow-sm">
            {durations.map((d) => (
              <button
                key={d.key}
                onClick={() => setSelectedDuration(d.key)}
                className={`px-4 py-2 text-sm font-medium transition-all rounded-md ${
                  selectedDuration === d.key
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Route summary */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="grid grid-cols-3 gap-4 p-5 bg-card/80 backdrop-blur-sm border border-border rounded-xl shadow-sm max-w-md mx-auto"
        >
          <div className="text-center">
            <span className="font-display text-2xl font-semibold block">{routeStops.length}</span>
            <span className="text-[11px] text-muted-foreground">{routeStops.length === 1 ? 'Venue' : 'Venues'}</span>
          </div>
          <div className="text-center border-x border-border">
            <span className="font-display text-2xl font-semibold block">{totalArtworks}</span>
            <span className="text-[11px] text-muted-foreground">Artworks</span>
          </div>
          <div className="text-center">
            <span className="font-display text-2xl font-semibold block">{durations.find(d => d.key === selectedDuration)?.label}</span>
            <span className="text-[11px] text-muted-foreground">Duration</span>
          </div>
        </motion.div>
      </motion.section>

      {/* Transition divider */}
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 border-t border-dashed border-border" />
          <span className="font-hand text-lg text-muted-foreground">↓ your stops ↓</span>
          <div className="flex-1 border-t border-dashed border-border" />
        </div>
      </div>

      {/* Timeline itinerary — wider cards */}
      <section className="relative z-10 px-4 max-w-4xl mx-auto pb-8">
        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-[18px] top-4 bottom-4 w-px bg-gradient-to-b from-primary/30 via-border to-border" />

          {routeStops.map(([museum, artworks], stopIndex) => {
            const stopStartMinutes = currentMinutes;
            const startTimeStr = `${Math.floor(stopStartMinutes / 60)}:${String(stopStartMinutes % 60).padStart(2, '0')}`;

            return (
              <motion.div
                key={museum}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + stopIndex * 0.12 }}
                className="relative mb-8 last:mb-0"
              >
                {/* Timeline node */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative z-10 w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold flex-shrink-0 shadow-sm">
                    {stopIndex + 1}
                  </div>
                  <div className="flex-1 min-w-0 pt-0.5">
                    <div className="flex items-baseline gap-2 mb-0.5">
                      <h3 className="font-display text-lg font-semibold">{museum}</h3>
                      <span className="text-xs text-muted-foreground font-hand text-base">@ {startTimeStr}</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                      <MapPin size={9} /> {artworks[0].museumAddress}
                    </p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      <Clock size={9} className="inline mr-1" />{dwellTimes[selectedDuration]} suggested · {artworks.length} {artworks.length === 1 ? 'work' : 'works'}
                    </p>
                  </div>
                </div>

                {/* Artwork cards — wider layout */}
                <div className="ml-[52px] space-y-3 mb-4">
                  {artworks.map((artwork, i) => {
                    const artworkStart = stopStartMinutes + i * parseInt(artwork.viewingTime || '10');
                    const timeStr = `${Math.floor(artworkStart / 60)}:${String(artworkStart % 60).padStart(2, '0')}`;
                    if (i === artworks.length - 1) {
                      currentMinutes = artworkStart + parseInt(artwork.viewingTime || '10') + 8;
                    }
                    const cardRotations = [0.5, -0.8, 0.3, -0.5, 0.7];

                    return (
                      <motion.div
                        key={artwork.id}
                        initial={{ opacity: 0, y: 8, rotate: cardRotations[i % cardRotations.length] }}
                        animate={{ opacity: 1, y: 0, rotate: cardRotations[i % cardRotations.length] }}
                        whileHover={{ rotate: 0, scale: 1.01 }}
                        transition={{ duration: 0.35, delay: 0.7 + stopIndex * 0.12 + i * 0.06 }}
                        className="bg-card/90 backdrop-blur-sm border border-border rounded-lg overflow-hidden hover:shadow-md transition-all group"
                      >
                        <div className="flex gap-0">
                          <div className="w-28 sm:w-36 flex-shrink-0 relative">
                            <SafeImage src={artwork.image} alt={artwork.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                            <span className="absolute bottom-1.5 left-1.5 text-[9px] bg-background/85 backdrop-blur-sm px-1.5 py-0.5 rounded-sm text-muted-foreground font-medium">
                              {timeStr}
                            </span>
                          </div>
                          <div className="flex-1 p-4 min-w-0 space-y-1">
                            <h4 className="font-display text-[15px] sm:text-base font-semibold leading-tight">{artwork.title}</h4>
                            <p className="text-xs text-muted-foreground">{artwork.artist}, {artwork.year}</p>
                            <div className="flex items-center gap-3 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Eye size={10} /> {artwork.viewingTime || '10 min'}
                              </span>
                              {artwork.museumFloor && (
                                <span className="flex items-center gap-1">
                                  <MapPin size={9} /> {artwork.museumFloor}
                                </span>
                              )}
                            </div>
                            {artwork.description && (
                              <p className="text-[11px] text-muted-foreground leading-relaxed pt-1.5 border-t border-border/50 mt-1.5">
                                {artwork.description}
                              </p>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Transport connector */}
                {stopIndex < routeStops.length - 1 && (
                  <div className="ml-[52px] flex items-center gap-2 py-1 mb-2">
                    <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground bg-secondary/70 px-3 py-1.5 rounded-full">
                      {stopIndex % 2 === 0 ? <Footprints size={11} /> : <Train size={11} />}
                      <span>{stopIndex % 2 === 0 ? 'Walk' : 'Subway'} · ~{8 + stopIndex * 4} min</span>
                      <Navigation size={9} className="ml-1 text-muted-foreground/50" />
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Actions */}
      <section className="relative z-10 px-4 max-w-4xl mx-auto pb-12">
        <div className="editorial-divider mb-6" />
        <div className="flex flex-wrap gap-3 justify-center mb-8">
          <Button onClick={handleSave} disabled={saved} variant={saved ? 'secondary' : 'default'} size="sm">
            <Heart size={14} className="mr-1.5" />
            {saved ? 'Saved ✦' : 'Save route'}
          </Button>
          <Button variant="outline" size="sm" onClick={() => setShareOpen(true)}>
            <Share2 size={14} className="mr-1.5" />
            Share
          </Button>
          <Button variant="outline" size="sm" onClick={handleDownload}>
            <Download size={14} className="mr-1.5" />
            Download PDF
          </Button>
        </div>

        <div className="text-center pb-8">
          <button
            onClick={() => { clearSelection(); navigate('/'); }}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors font-hand text-lg"
          >
            Start a new route →
          </button>
        </div>
      </section>

      <ShareModal open={shareOpen} onOpenChange={setShareOpen} title={route.name} />
    </div>
  );
};

export default RoutePage;
