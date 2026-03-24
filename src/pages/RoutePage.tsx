import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, Download, Share2, Heart, Footprints, Check, Eye } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { generateRoutePDF } from '@/lib/generatePDF';
import type { SavedRoute } from '@/data/mockData';

const durations = [
  { key: '1h', label: '1 hour', emoji: '⚡', description: 'Quick but memorable' },
  { key: '2-3h', label: '2–3 hours', emoji: '☕', description: 'A proper art date' },
  { key: 'half', label: 'Half day', emoji: '🌤️', description: 'A rich exploration' },
  { key: 'full', label: 'Full day', emoji: '🌅', description: 'The complete journey' },
];

const dwellTimes: Record<string, string> = { '1h': '45 min', '2-3h': '50 min', 'half': '40 min', 'full': '35 min' };

const RoutePage = () => {
  const navigate = useNavigate();
  const { selectedArtworks, saveRoute, clearSelection } = useApp();
  const { toast } = useToast();
  const [selectedDuration, setSelectedDuration] = useState('1h');
  const [saved, setSaved] = useState(false);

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

  const buildRoute = (): SavedRoute => ({
    id: Date.now().toString(),
    name: `Art Route — ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`,
    duration: durations.find(d => d.key === selectedDuration)?.label || '1 hour',
    city: 'New York',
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
    toast({ title: 'Route saved! ✦', description: 'Find it in My Routes anytime.' });
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    toast({ title: 'Link copied!', description: 'Share your cultural adventure with friends.' });
  };

  const handleDownload = () => {
    try {
      generateRoutePDF(buildRoute(), selectedDuration);
      toast({ title: 'PDF downloaded! 📄', description: 'Your itinerary is ready to print.' });
    } catch {
      toast({ title: 'Download failed', description: 'Please try again.' });
    }
  };

  if (selectedArtworks.length === 0) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 text-center">
        <span className="text-6xl mb-4">🗺️</span>
        <h1 className="font-handwritten text-4xl font-bold mb-3">No artworks selected yet</h1>
        <p className="text-muted-foreground mb-6">Head back and pick some art that speaks to you.</p>
        <Button onClick={() => navigate('/results')} className="bg-primary text-primary-foreground">
          Discover artworks
        </Button>
      </div>
    );
  }

  // Compute a start time for the itinerary
  const startHour = 10;
  let currentMinutes = startHour * 60;

  return (
    <div className="min-h-[calc(100vh-4rem)] px-4 py-8 max-w-3xl mx-auto">
      <button onClick={() => navigate('/results')} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
        <ArrowLeft size={16} /> Back to artworks
      </button>

      <div className="text-center mb-10">
        <div className="stamp mb-4 animate-stamp">your route</div>
        <h1 className="font-handwritten text-4xl md:text-5xl font-bold mb-2">Your Cultural Itinerary ✦</h1>
        <p className="text-muted-foreground">A hand-crafted route through art worth seeing.</p>
      </div>

      {/* Duration tabs - all visible, default 1h */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {durations.map((d, i) => (
          <button
            key={d.key}
            onClick={() => setSelectedDuration(d.key)}
            className={`p-4 rounded-xl border-2 text-left transition-all hover-lift ${
              selectedDuration === d.key
                ? 'border-primary bg-card sticker-shadow'
                : 'border-dashed border-border bg-card'
            }`}
            style={{ transform: `rotate(${[-1, 0.5, -0.5, 1][i]}deg)` }}
          >
            <span className="text-2xl block mb-1">{d.emoji}</span>
            <span className="font-handwritten text-lg font-semibold block">{d.label}</span>
            <span className="text-xs text-muted-foreground">{d.description}</span>
          </button>
        ))}
      </div>

      {/* Journal header */}
      <div className="text-center mb-8">
        <p className="font-handwritten text-2xl text-primary">
          ✦ {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} ✦
        </p>
        <p className="text-sm text-muted-foreground">{routeStops.length} {routeStops.length === 1 ? 'stop' : 'stops'} · {durations.find(d => d.key === selectedDuration)?.label}</p>
      </div>

      {/* Itinerary */}
      <div className="space-y-0 relative animate-fade-in">
        {routeStops.map(([museum, artworks], stopIndex) => {
          const stopStartMinutes = currentMinutes;

          return (
            <div key={museum}>
              {/* Stop card */}
              <div
                className="relative bg-card rounded-xl border border-border p-6 sticker-shadow mb-2"
                style={{ transform: `rotate(${stopIndex % 2 === 0 ? -0.5 : 0.5}deg)` }}
              >
                {/* Tape */}
                <div className="absolute -top-2.5 left-8 w-14 h-5 tape-strip rounded-sm" style={{ transform: 'rotate(-3deg)' }} />

                {/* Stop number badge */}
                <div className="absolute -left-3 top-6 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-handwritten text-lg font-bold shadow-sm">
                  {stopIndex + 1}
                </div>

                <div className="ml-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-handwritten text-2xl font-bold">{museum}</h3>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                        <MapPin size={10} /> {artworks[0].museumAddress}
                      </p>
                    </div>
                    <div className="stamp text-xs">{dwellTimes[selectedDuration]}</div>
                  </div>

                  {/* Individual artwork cards - richer design */}
                  <div className="space-y-4 mt-4">
                    {artworks.map((artwork, i) => {
                      const artworkStart = stopStartMinutes + i * parseInt(artwork.viewingTime || '10');
                      const timeStr = `${Math.floor(artworkStart / 60)}:${String(artworkStart % 60).padStart(2, '0')}`;
                      // Accumulate for next stop
                      if (i === artworks.length - 1) {
                        currentMinutes = artworkStart + parseInt(artwork.viewingTime || '10') + 8;
                      }

                      return (
                        <div
                          key={artwork.id}
                          className="bg-background rounded-lg border border-border overflow-hidden"
                          style={{ transform: `rotate(${[-0.3, 0.2, -0.15][i % 3]}deg)` }}
                        >
                          <div className="flex gap-0">
                            {/* Artwork image - polaroid style */}
                            <div className="w-28 sm:w-36 flex-shrink-0 p-2">
                              <div className="bg-card p-1.5 pb-5 shadow-sm rounded-sm border border-border">
                                <img src={artwork.image} alt={artwork.title} className="w-full aspect-square object-cover rounded-sm" />
                                <p className="font-handwritten text-[10px] mt-1 text-center truncate text-muted-foreground">{artwork.artist}</p>
                              </div>
                            </div>

                            {/* Info section */}
                            <div className="flex-1 p-3 sm:p-4 min-w-0">
                              {/* Time and viewing duration header */}
                              <div className="flex items-center justify-between mb-1.5">
                                <span className="text-xs text-muted-foreground font-mono">{timeStr}</span>
                                <span className="text-xs text-muted-foreground flex items-center gap-1">
                                  <Eye size={10} /> {artwork.viewingTime || '10 min'}
                                </span>
                              </div>

                              <h4 className="font-handwritten text-lg font-bold leading-tight mb-0.5">{artwork.title}</h4>
                              <p className="text-xs text-muted-foreground mb-1.5">
                                {artwork.artist}, {artwork.year}
                              </p>

                              {artwork.museumFloor && (
                                <p className="text-xs text-muted-foreground flex items-center gap-1 mb-2">
                                  <MapPin size={9} /> {artwork.museumFloor}
                                </p>
                              )}

                              {/* Why it matters note */}
                              <div className="paper-bg rounded-md p-2 dashed-warm">
                                <p className="text-xs text-muted-foreground italic leading-relaxed">
                                  {artwork.whyAppeared}
                                </p>
                              </div>

                              {/* Tip */}
                              {i === 0 && (
                                <p className="text-xs text-primary mt-2 font-handwritten text-sm">
                                  💡 {museum.includes('Met') ? 'Go early — galleries are quieter before noon' : 'Lower level usually has no queue'}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Checklist */}
                  <div className="mt-4 space-y-1.5">
                    {artworks.map(a => (
                      <div key={a.id} className="flex items-center gap-2 text-sm">
                        <div className="w-4 h-4 rounded border border-border flex items-center justify-center flex-shrink-0">
                          <Check size={10} className="text-muted-foreground" />
                        </div>
                        <span className="text-foreground">{a.title}</span>
                        <span className="text-xs text-muted-foreground">— {a.artist}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Transport between stops */}
              {stopIndex < routeStops.length - 1 && (
                <div className="flex items-center gap-3 py-4 pl-8">
                  <div className="w-px h-8 border-l-2 border-dashed border-border ml-1" />
                  <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted px-3 py-1.5 rounded-full">
                    <Footprints size={14} />
                    <span>Walk ~{8 + stopIndex * 4} min south</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap gap-3 justify-center mt-12 mb-8">
        <Button
          onClick={handleSave}
          disabled={saved}
          className={saved ? 'bg-secondary text-secondary-foreground' : 'bg-primary text-primary-foreground hover:bg-primary/90'}
        >
          <Heart size={16} className="mr-2" />
          {saved ? 'Saved ✓' : 'Save this route'}
        </Button>
        <Button variant="outline" onClick={handleShare}>
          <Share2 size={16} className="mr-2" />
          Share
        </Button>
        <Button variant="outline" onClick={handleDownload}>
          <Download size={16} className="mr-2" />
          Download PDF
        </Button>
      </div>

      <div className="text-center pb-8">
        <button
          onClick={() => { clearSelection(); navigate('/'); }}
          className="text-sm text-muted-foreground hover:text-foreground transition-colors font-handwritten text-base"
        >
          Start a new adventure →
        </button>
      </div>
    </div>
  );
};

export default RoutePage;
