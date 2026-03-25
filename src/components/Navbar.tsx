import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MapPin, Heart, Compass, Pencil, Check } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const { location, setLocation } = useApp();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [cityInput, setCityInput] = useState('');
  const [showRefreshModal, setShowRefreshModal] = useState(false);
  const [pendingCity, setPendingCity] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) inputRef.current.focus();
  }, [editing]);

  const handleEdit = () => {
    setCityInput(location?.city || '');
    setEditing(true);
  };

  const handleSave = () => {
    const city = cityInput.trim();
    if (!city) { setEditing(false); return; }
    setEditing(false);
    if (location?.city && city !== location.city && (pathname === '/results' || pathname === '/route')) {
      setPendingCity(city);
      setShowRefreshModal(true);
    } else {
      setLocation({ lat: 0, lng: 0, city });
    }
  };

  const confirmLocationChange = (refresh: boolean) => {
    setLocation({ lat: 0, lng: 0, city: pendingCity });
    setShowRefreshModal(false);
    if (refresh) navigate(pathname);
  };

  return (
    <>
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-background/90 border-b border-border">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/" className="font-hand text-2xl font-bold text-foreground">
            Artlas 🗺️
          </Link>

          <div className="flex items-center gap-5">
            <Link
              to="/"
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors font-hand text-base ${
                pathname === '/' ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Compass size={15} />
              <span className="hidden sm:inline">Explore</span>
            </Link>
            <Link
              to="/favorites"
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors font-hand text-base ${
                pathname === '/favorites' ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Heart size={15} />
              <span className="hidden sm:inline">Saved</span>
            </Link>

            {editing ? (
              <div className="flex items-center gap-1 bg-secondary rounded-full px-2.5 py-1">
                <MapPin size={12} className="text-muted-foreground flex-shrink-0" />
                <input
                  ref={inputRef}
                  value={cityInput}
                  onChange={(e) => setCityInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleSave(); if (e.key === 'Escape') setEditing(false); }}
                  placeholder="City..."
                  className="bg-transparent text-xs w-24 sm:w-28 outline-none text-foreground placeholder:text-muted-foreground font-hand text-sm"
                />
                <button onClick={handleSave} className="text-foreground hover:text-primary transition-colors">
                  <Check size={12} />
                </button>
              </div>
            ) : (
              <button
                onClick={handleEdit}
                className="flex items-center gap-1 text-xs text-muted-foreground bg-secondary px-2.5 py-1.5 rounded-full hover:bg-accent transition-colors group font-hand text-sm"
              >
                <MapPin size={11} />
                <span>{location?.city || 'Set location'}</span>
                <Pencil size={9} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            )}
          </div>
        </div>
      </nav>

      <Dialog open={showRefreshModal} onOpenChange={setShowRefreshModal}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="font-hand text-2xl">Location updated</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground font-body">
            You changed your location to <span className="font-medium text-foreground">{pendingCity}</span>. 
            This may affect your recommendations. Refresh to see updated results?
          </p>
          <div className="flex gap-3 mt-2">
            <Button variant="outline" onClick={() => confirmLocationChange(false)} className="flex-1 font-hand text-base">
              Keep current
            </Button>
            <Button onClick={() => confirmLocationChange(true)} className="flex-1 font-hand text-base">
              Refresh results
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Navbar;
