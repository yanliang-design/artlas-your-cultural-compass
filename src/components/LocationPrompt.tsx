import { useState, useMemo } from 'react';
import { MapPin } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useApp } from '@/context/AppContext';
import { getAvailableCities, getArtworksByCity } from '@/lib/locationFilter';

interface LocationPromptProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const LocationPrompt = ({ open, onOpenChange }: LocationPromptProps) => {
  const { setLocation, setLocationDenied } = useApp();
  const [manualCity, setManualCity] = useState('');
  const [showManual, setShowManual] = useState(false);
  const [loading, setLoading] = useState(false);

  // Top cities sorted by artwork count
  const topCities = useMemo(() => {
    const cities = getAvailableCities();
    return cities
      .map(c => ({ name: c, count: getArtworksByCity(c).length }))
      .filter(c => c.count > 0)
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);
  }, []);

  const selectCity = (city: string) => {
    setLocation({ lat: 0, lng: 0, city });
    onOpenChange(false);
  };

  const requestLocation = () => {
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        // Default to nearest available city — for now pick first top city
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude, city: topCities[0]?.name || 'London' });
        setLoading(false);
        onOpenChange(false);
      },
      () => {
        setLocationDenied(true);
        setShowManual(true);
        setLoading(false);
      }
    );
  };

  const handleManualSubmit = () => {
    if (manualCity.trim()) {
      selectCity(manualCity.trim());
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">Where are you?</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <p className="text-sm text-muted-foreground leading-relaxed">
            Your location helps us recommend nearby museums and galleries you can visit today.
          </p>

          {/* Quick city picks */}
          <div className="flex flex-wrap gap-2">
            {topCities.map(c => (
              <button
                key={c.name}
                onClick={() => selectCity(c.name)}
                className="px-3 py-1.5 text-xs font-medium rounded-full border border-border bg-card hover:border-primary/40 hover:bg-primary/5 transition-all"
              >
                {c.name}
              </button>
            ))}
          </div>

          {!showManual ? (
            <div className="space-y-3">
              <Button
                onClick={requestLocation}
                className="w-full"
                disabled={loading}
              >
                <MapPin size={15} className="mr-2" />
                {loading ? 'Finding you…' : 'Share my location'}
              </Button>
              <button
                onClick={() => setShowManual(true)}
                className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                I'll type my city instead
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <Input
                placeholder="e.g. New York, Paris, London…"
                value={manualCity}
                onChange={(e) => setManualCity(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleManualSubmit()}
              />
              <Button
                onClick={handleManualSubmit}
                className="w-full"
                disabled={!manualCity.trim()}
              >
                Continue
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LocationPrompt;
