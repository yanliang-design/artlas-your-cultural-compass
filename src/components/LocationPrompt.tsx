import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useApp } from '@/context/AppContext';

interface LocationPromptProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const LocationPrompt = ({ open, onOpenChange }: LocationPromptProps) => {
  const { setLocation, setLocationDenied } = useApp();
  const [manualCity, setManualCity] = useState('');
  const [showManual, setShowManual] = useState(false);
  const [loading, setLoading] = useState(false);

  const requestLocation = () => {
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude, city: 'New York' });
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
      setLocation({ lat: 40.7128, lng: -74.006, city: manualCity.trim() });
      onOpenChange(false);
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
