import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, Download, Share2, Heart, Footprints, Eye, Train, Minus, Plus } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { generateRoutePDF } from '@/lib/generatePDF';
import ShareModal from '@/components/ShareModal';
import type { SavedRoute } from '@/data/mockData';

const durations = [
  { key: '1h', label: '1 hour' },
  { key: '2-3h', label: '2–3 hours' },
  { key: 'half', label: 'Half day' },
  { key: 'full', label: 'Full day' },
];

const dwellTimes: Record<string, string> = { '1h': '45 min', '2-3h': '50 min', 'half': '40 min', 'full': '35 min' };

const routeVibes: Record<string, { highlights: string; avoids: string; vibe: string }> = {
  '1h': { highlights: 'Top picks only — the essentials', avoids: 'Long walks between venues', vibe: 'Quick cultural fix' },
  '2-3h': { highlights: 'A thoughtful selection across venues', avoids: 'Rushing between stops', vibe: 'A proper art afternoon' },
  'half': { highlights: 'Rich exploration with breathing room', avoids: 'Exhaustion — built-in pauses', vibe: 'Deep but comfortable' },
  'full': { highlights: 'Everything you selected, nothing skipped', avoids: 'Nothing — this is the full journey', vibe: 'Complete immersion' },
};

// Slight rotations for diary-like stop cards
const stopRotations = ['rotate-[-0.4deg]', 'rotate-[0.3deg]', 'rotate-[-0.2deg]', 'rotate-[0.5deg]', 'rotate-[-0.3deg]'];

const RoutePage = () => {
  const navigate = useNavigate();
  const { selectedArtworks, saveRoute, clearSelection } = useApp();
  const { toast } = useToast();
  const [selectedDuration, setSelectedDuration] = useState('1h');
  const [saved, setSaved] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [artworkLimit, setArtworkLimit] = useState<number | null>(null);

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

  // Editable artwork count
  const naturalTotal = routeStops.reduce((sum, [, arts]) => sum + arts.length, 0);
  const displayTotal = artworkLimit !== null ? Math.min(artworkLimit, naturalTotal) : naturalTotal;

  const adjustArtworkCount = (delta: number) => {
    const current = artworkLimit ?? naturalTotal;
    const next = Math.max(1, Math.min(naturalTotal, current + delta));
    setArtworkLimit(next);
  };

  // Summary data for each duration
  const summaries = durations.map(d => {
    const max = d.key === '1h' ? 1 : d.key === '2-3h' ? 2 : d.key === 'half' ? 3 : museumGroups.length;
    const stops = museumGroups.slice(0, max);
    const arts = stops.reduce((s, [, a]) => s + a.length, 0);
    const vibe = routeVibes[d.key];
    return { ...d, stops: stops.length, artworks: arts, ...vibe };
  });

  const buildRoute = (): SavedRoute => ({
    id: Date.now().toString(),
    name: `Art Route — ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`,
    duration: durations.find(d => d.key === selectedDuration)?.label || '1 hour',
    city: 'New York',
    stops: routeStops.map(([museum, artworks]) => ({
      museum,
      address: artworks[0].museumAddress,
      artworks: artworkLimit ? artworks.slice(0, Math.ceil(artworkLimit / routeStops.length)) : artworks,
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
    toast({ title: 'Route saved', description: 'Find it in your Saved routes.' });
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
        <p className="editorial-label mb-4">No selection</p>
        <h1 className="font-display text-3xl font-semibold mb-3">No artworks selected</h1>
        <p className="text-muted-foreground mb-6 text-sm">Go back and select art that interests you.</p>
        <Button onClick={() => navigate('/results')}>Discover artworks</Button>
      </div>
    );
  }

  let currentMinutes = 10 * 60;
  const route = buildRoute();

  return (
    <div className="min-h-[calc(100vh-3.5rem)] px-4 py-8 max-w-3xl mx-auto">
      <button onClick={() => navigate('/results')} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors text-sm">
        <ArrowLeft size={14} /> Back to artworks
      </button>

      {/* Header */}
      <div className="mb-10">
        <p className="editorial-label mb-3">Your Itinerary</p>
        <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2">Cultural Route</h1>
        <p className="text-muted-foreground text-sm">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Duration tabs — clean labels only */}
      <div className="flex justify-center mb-8">
        <div className="inline-flex border-b border-border">
          {durations.map((d) => (
            <button
              key={d.key}
              onClick={() => { setSelectedDuration(d.key); setArtworkLimit(null); }}
              className={`px-5 py-2.5 text-sm font-medium transition-all border-b-2 -mb-px ${
                selectedDuration === d.key
                  ? 'border-primary text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Route summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
        {summaries.filter(s => s.key === selectedDuration).map((s) => (
          <div key={s.key} className="sm:col-span-2 border border-border rounded-lg p-5 bg-card">
            <div className="grid grid-cols-3 gap-4 text-center mb-4">
              <div>
                <span className="font-display text-2xl font-semibold block">{routeStops.length}</span>
                <span className="text-xs text-muted-foreground">{routeStops.length === 1 ? 'Venue' : 'Venues'}</span>
              </div>
              <div>
                {/* Editable artwork count */}
                <div className="flex items-center justify-center gap-2">
                  <button
                    onClick={() => adjustArtworkCount(-1)}
                    className="w-5 h-5 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                  >
                    <Minus size={10} />
                  </button>
                  <span className="font-display text-2xl font-semibold">{displayTotal}</span>
                  <button
                    onClick={() => adjustArtworkCount(1)}
                    className="w-5 h-5 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                  >
                    <Plus size={10} />
                  </button>
                </div>
                <span className="text-xs text-muted-foreground">Artworks</span>
              </div>
              <div>
                <span className="font-display text-2xl font-semibold block">{s.label}</span>
                <span className="text-xs text-muted-foreground">Duration</span>
              </div>
            </div>
            <div className="border-t border-border pt-4 space-y-2">
              <p className="text-sm text-foreground"><span className="text-muted-foreground mr-2">Highlights:</span>{s.highlights}</p>
              <p className="text-sm text-foreground"><span className="text-muted-foreground mr-2">Avoids:</span>{s.avoids}</p>
              <p className="text-sm text-muted-foreground italic">{s.vibe}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="editorial-divider mb-8" />

      {/* Itinerary — diary-spread style */}
      <div className="space-y-0 relative animate-fade-in">
        {routeStops.map(([museum, artworks], stopIndex) => {
          const limitedArtworks = artworkLimit
            ? artworks.slice(0, Math.ceil((artworkLimit ?? naturalTotal) / routeStops.length))
            : artworks;
          const stopStartMinutes = currentMinutes;
          const rotation = stopRotations[stopIndex % stopRotations.length];

          return (
            <div key={museum}>
              {/* Stop header — diary note style */}
              <div className={`${rotation} mb-5 bg-card border border-border rounded-lg p-5 hover:rotate-0 transition-transform`}>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-display text-sm font-semibold flex-shrink-0">
                    {stopIndex + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-xl font-semibold">{museum}</h3>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                      <MapPin size={10} /> {artworks[0].museumAddress}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      <Clock size={10} className="inline mr-1" />{dwellTimes[selectedDuration]} suggested · {limitedArtworks.length} works
                    </p>
                  </div>
                </div>
              </div>

              {/* Artwork cards — diary entries */}
              <div className="ml-4 sm:ml-8 space-y-4 mb-6 pl-4 border-l-2 border-dashed border-border">
                {limitedArtworks.map((artwork, i) => {
                  const artworkStart = stopStartMinutes + i * parseInt(artwork.viewingTime || '10');
                  const timeStr = `${Math.floor(artworkStart / 60)}:${String(artworkStart % 60).padStart(2, '0')}`;
                  if (i === limitedArtworks.length - 1) {
                    currentMinutes = artworkStart + parseInt(artwork.viewingTime || '10') + 8;
                  }

                  return (
                    <div
                      key={artwork.id}
                      className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-sm transition-shadow"
                    >
                      <div className="flex gap-0">
                        {/* Image — sticker feel */}
                        <div className="w-28 sm:w-36 flex-shrink-0 relative">
                          <img src={artwork.image} alt={artwork.title} className="w-full h-full object-cover" />
                          {/* Time stamp overlay */}
                          <span className="absolute bottom-1.5 left-1.5 text-[10px] font-mono bg-background/80 backdrop-blur-sm px-1.5 py-0.5 rounded text-muted-foreground">
                            {timeStr}
                          </span>
                        </div>

                        {/* Details — editorial diary note */}
                        <div className="flex-1 p-3 sm:p-4 min-w-0 space-y-1">
                          <h4 className="font-display text-base font-semibold leading-tight">{artwork.title}</h4>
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

                          <p className="text-xs text-muted-foreground leading-relaxed italic pt-1.5 border-t border-border mt-1.5">
                            {artwork.whyAppeared}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Transport — dotted line journey feel */}
              {stopIndex < routeStops.length - 1 && (
                <div className="ml-4 sm:ml-8 flex items-center gap-3 py-3 mb-4 pl-4">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground bg-secondary/80 px-3 py-1.5 rounded-full">
                    {stopIndex % 2 === 0 ? <Footprints size={12} /> : <Train size={12} />}
                    <span>{stopIndex % 2 === 0 ? 'Walk' : 'Subway'} · ~{8 + stopIndex * 4} min</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Actions */}
      <div className="editorial-divider mt-8 mb-6" />
      <div className="flex flex-wrap gap-3 justify-center mb-8">
        <Button
          onClick={handleSave}
          disabled={saved}
          variant={saved ? 'secondary' : 'default'}
        >
          <Heart size={15} className="mr-1.5" />
          {saved ? 'Saved' : 'Save route'}
        </Button>
        <Button variant="outline" onClick={() => setShareOpen(true)}>
          <Share2 size={15} className="mr-1.5" />
          Share
        </Button>
        <Button variant="outline" onClick={handleDownload}>
          <Download size={15} className="mr-1.5" />
          Download PDF
        </Button>
      </div>

      <div className="text-center pb-8">
        <button
          onClick={() => { clearSelection(); navigate('/'); }}
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Start a new route →
        </button>
      </div>

      <ShareModal open={shareOpen} onOpenChange={setShareOpen} title={route.name} />
    </div>
  );
};

export default RoutePage;
