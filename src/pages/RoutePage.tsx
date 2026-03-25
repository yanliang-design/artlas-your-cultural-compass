import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, Download, Share2, Heart, Footprints, Eye, Train } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { generateRoutePDF } from '@/lib/generatePDF';
import ShareModal from '@/components/ShareModal';
import type { SavedRoute } from '@/data/mockData';

const durations = [
  { key: '1h', label: '1 hour', description: 'Quick highlights' },
  { key: '2-3h', label: '2–3 hours', description: 'A proper visit' },
  { key: 'half', label: 'Half day', description: 'Rich exploration' },
  { key: 'full', label: 'Full day', description: 'Complete journey' },
];

const dwellTimes: Record<string, string> = { '1h': '45 min', '2-3h': '50 min', 'half': '40 min', 'full': '35 min' };

const RoutePage = () => {
  const navigate = useNavigate();
  const { selectedArtworks, saveRoute, clearSelection } = useApp();
  const { toast } = useToast();
  const [selectedDuration, setSelectedDuration] = useState('1h');
  const [saved, setSaved] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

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

  // Route summary data for each duration
  const summaries = durations.map(d => {
    const max = d.key === '1h' ? 1 : d.key === '2-3h' ? 2 : d.key === 'half' ? 3 : museumGroups.length;
    const stops = museumGroups.slice(0, max);
    const arts = stops.reduce((s, [, a]) => s + a.length, 0);
    return { ...d, stops: stops.length, artworks: arts };
  });

  return (
    <div className="min-h-[calc(100vh-3.5rem)] px-4 py-8 max-w-3xl mx-auto">
      <button onClick={() => navigate('/results')} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors text-sm">
        <ArrowLeft size={14} /> Back to artworks
      </button>

      <div className="mb-10">
        <p className="editorial-label mb-3">Your Itinerary</p>
        <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2">Cultural Route</h1>
        <p className="text-muted-foreground text-sm">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} · {totalArtworks} artworks across {routeStops.length} {routeStops.length === 1 ? 'venue' : 'venues'}
        </p>
      </div>

      {/* Route summaries */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {summaries.map((s) => (
          <button
            key={s.key}
            onClick={() => setSelectedDuration(s.key)}
            className={`p-4 rounded-lg border text-left transition-all ${
              selectedDuration === s.key
                ? 'border-primary bg-card shadow-sm'
                : 'border-border bg-card hover:border-primary/30'
            }`}
          >
            <span className="font-display text-lg font-semibold block">{s.label}</span>
            <span className="text-xs text-muted-foreground block mt-1">{s.stops} {s.stops === 1 ? 'venue' : 'venues'} · {s.artworks} works</span>
            <span className="text-xs text-muted-foreground block">{s.description}</span>
          </button>
        ))}
      </div>

      {/* Route overview */}
      <div className="border border-border rounded-lg p-5 bg-card mb-8">
        <p className="editorial-label mb-3">Route overview</p>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <span className="font-display text-2xl font-semibold block">{routeStops.length}</span>
            <span className="text-xs text-muted-foreground">{routeStops.length === 1 ? 'Venue' : 'Venues'}</span>
          </div>
          <div>
            <span className="font-display text-2xl font-semibold block">{totalArtworks}</span>
            <span className="text-xs text-muted-foreground">Artworks</span>
          </div>
          <div>
            <span className="font-display text-2xl font-semibold block">{durations.find(d => d.key === selectedDuration)?.label}</span>
            <span className="text-xs text-muted-foreground">Duration</span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mt-4 pt-4 border-t border-border leading-relaxed">
          {selectedDuration === '1h' && 'A focused visit to the highlights — perfect for a lunch break or quick cultural fix.'}
          {selectedDuration === '2-3h' && 'Enough time to explore thoughtfully without rushing. A proper art afternoon.'}
          {selectedDuration === 'half' && 'A rich exploration across multiple venues. Bring comfortable shoes.'}
          {selectedDuration === 'full' && 'The complete journey through everything you selected. Take your time, soak it in.'}
        </p>
      </div>

      <div className="editorial-divider mb-8" />

      {/* Itinerary */}
      <div className="space-y-0 relative animate-fade-in">
        {routeStops.map(([museum, artworks], stopIndex) => {
          const stopStartMinutes = currentMinutes;

          return (
            <div key={museum}>
              {/* Stop header */}
              <div className="flex items-start gap-4 mb-5">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-display text-sm font-semibold flex-shrink-0 mt-0.5">
                  {stopIndex + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-xl font-semibold">{museum}</h3>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                    <MapPin size={10} /> {artworks[0].museumAddress}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    <Clock size={10} className="inline mr-1" />{dwellTimes[selectedDuration]} suggested
                  </p>
                </div>
              </div>

              {/* Artwork cards */}
              <div className="ml-12 space-y-3 mb-6">
                {artworks.map((artwork, i) => {
                  const artworkStart = stopStartMinutes + i * parseInt(artwork.viewingTime || '10');
                  const timeStr = `${Math.floor(artworkStart / 60)}:${String(artworkStart % 60).padStart(2, '0')}`;
                  if (i === artworks.length - 1) {
                    currentMinutes = artworkStart + parseInt(artwork.viewingTime || '10') + 8;
                  }

                  return (
                    <div
                      key={artwork.id}
                      className="border border-border rounded-lg overflow-hidden bg-card"
                    >
                      <div className="flex gap-0">
                        {/* Image */}
                        <div className="w-24 sm:w-32 flex-shrink-0">
                          <img src={artwork.image} alt={artwork.title} className="w-full h-full object-cover" />
                        </div>

                        {/* Details */}
                        <div className="flex-1 p-3 sm:p-4 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs text-muted-foreground font-mono">{timeStr}</span>
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                              <Eye size={10} /> {artwork.viewingTime || '10 min'}
                            </span>
                          </div>

                          <h4 className="font-display text-base font-semibold leading-tight mb-0.5">{artwork.title}</h4>
                          <p className="text-xs text-muted-foreground">{artwork.artist}, {artwork.year}</p>

                          {artwork.museumFloor && (
                            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                              <MapPin size={9} /> {artwork.museumFloor}
                            </p>
                          )}

                          <p className="text-xs text-muted-foreground mt-2 leading-relaxed italic border-t border-border pt-2">
                            {artwork.whyAppeared}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Transport */}
              {stopIndex < routeStops.length - 1 && (
                <div className="ml-12 flex items-center gap-3 py-3 mb-4">
                  <div className="w-px h-6 border-l border-dashed border-border ml-3" />
                  <div className="flex items-center gap-2 text-xs text-muted-foreground bg-secondary px-3 py-1.5 rounded-full">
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

      <ShareModal open={shareOpen} onOpenChange={setShareOpen} title={buildRoute().name} />
    </div>
  );
};

export default RoutePage;
