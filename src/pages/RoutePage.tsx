import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, Download, Share2, Heart, Eye, Footprints, Train } from 'lucide-react';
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

const RoutePage = () => {
  const navigate = useNavigate();
  const { selectedArtworks, saveRoute, clearSelection } = useApp();
  const { toast } = useToast();
  const [selectedDuration, setSelectedDuration] = useState('2-3h');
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
    toast({ title: 'Route saved', description: 'Find it in your saved routes.' });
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
    <div className="min-h-[calc(100vh-3.5rem)] px-4 py-8 max-w-3xl mx-auto">
      <button onClick={() => navigate('/results')} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors text-sm">
        <ArrowLeft size={14} /> Back to artworks
      </button>

      {/* Header */}
      <div className="mb-10">
        <p className="editorial-label mb-3">Your Itinerary</p>
        <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 tracking-tight">My Cultural Route</h1>
        <p className="text-muted-foreground text-sm">{dateStr}</p>
      </div>

      {/* Duration tabs */}
      <div className="flex gap-1 mb-8 bg-secondary rounded-lg p-0.5 max-w-md">
        {durations.map((d) => (
          <button
            key={d.key}
            onClick={() => setSelectedDuration(d.key)}
            className={`flex-1 px-3 py-2 text-sm font-medium transition-all rounded-md ${
              selectedDuration === d.key
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {d.label}
          </button>
        ))}
      </div>

      {/* Route summary */}
      <div className="grid grid-cols-3 gap-4 mb-8 p-5 bg-card border border-border rounded-lg">
        <div className="text-center">
          <span className="font-display text-2xl font-semibold block">{routeStops.length}</span>
          <span className="text-xs text-muted-foreground">{routeStops.length === 1 ? 'Venue' : 'Venues'}</span>
        </div>
        <div className="text-center">
          <span className="font-display text-2xl font-semibold block">{totalArtworks}</span>
          <span className="text-xs text-muted-foreground">Artworks</span>
        </div>
        <div className="text-center">
          <span className="font-display text-2xl font-semibold block">{durations.find(d => d.key === selectedDuration)?.label}</span>
          <span className="text-xs text-muted-foreground">Duration</span>
        </div>
      </div>

      <div className="editorial-divider mb-8" />

      {/* Timeline itinerary */}
      <div className="relative animate-fade-in">
        {/* Vertical line */}
        <div className="absolute left-[18px] top-0 bottom-0 w-px bg-border" />

        {routeStops.map(([museum, artworks], stopIndex) => {
          const stopStartMinutes = currentMinutes;

          return (
            <div key={museum} className="relative mb-10 last:mb-0">
              {/* Timeline node */}
              <div className="flex items-start gap-4 mb-4">
                <div className="relative z-10 w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold flex-shrink-0">
                  {stopIndex + 1}
                </div>
                <div className="flex-1 min-w-0 pt-1">
                  <h3 className="font-display text-lg font-semibold">{museum}</h3>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                    <MapPin size={10} /> {artworks[0].museumAddress}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    <Clock size={10} className="inline mr-1" />{dwellTimes[selectedDuration]} suggested · {artworks.length} {artworks.length === 1 ? 'work' : 'works'}
                  </p>
                </div>
              </div>

              {/* Artwork cards */}
              <div className="ml-[42px] space-y-3 mb-4">
                {artworks.map((artwork, i) => {
                  const artworkStart = stopStartMinutes + i * parseInt(artwork.viewingTime || '10');
                  const timeStr = `${Math.floor(artworkStart / 60)}:${String(artworkStart % 60).padStart(2, '0')}`;
                  if (i === artworks.length - 1) {
                    currentMinutes = artworkStart + parseInt(artwork.viewingTime || '10') + 8;
                  }

                  return (
                    <div
                      key={artwork.id}
                      className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-sm transition-all"
                    >
                      <div className="flex gap-0">
                        <div className="w-24 sm:w-32 flex-shrink-0 relative">
                          <img src={artwork.image} alt={artwork.title} className="w-full h-full object-cover" />
                          <span className="absolute bottom-1.5 left-1.5 text-[10px] bg-background/80 backdrop-blur-sm px-1.5 py-0.5 rounded-sm text-muted-foreground font-medium">
                            {timeStr}
                          </span>
                        </div>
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

              {/* Transport connector */}
              {stopIndex < routeStops.length - 1 && (
                <div className="ml-[42px] flex items-center gap-2 py-2 mb-2">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-secondary px-3 py-1.5 rounded-full">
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
      <div className="editorial-divider mt-10 mb-6" />
      <div className="flex flex-wrap gap-3 justify-center mb-8">
        <Button onClick={handleSave} disabled={saved} variant={saved ? 'secondary' : 'default'} size="sm">
          <Heart size={14} className="mr-1.5" />
          {saved ? 'Saved' : 'Save route'}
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
