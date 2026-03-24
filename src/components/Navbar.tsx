import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MapPin, Heart, Compass, Pencil, Check } from 'lucide-react';
import { useApp } from '@/context/AppContext';

const Navbar = () => {
  const { location, setLocation } = useApp();
  const { pathname } = useLocation();
  const [editing, setEditing] = useState(false);
  const [cityInput, setCityInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [editing]);

  const handleEdit = () => {
    setCityInput(location?.city || '');
    setEditing(true);
  };

  const handleSave = () => {
    const city = cityInput.trim();
    if (city) {
      setLocation({ lat: 0, lng: 0, city });
    }
    setEditing(false);
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="font-handwritten text-3xl font-bold text-primary tracking-wide">
          Artlas ✦
        </Link>

        <div className="flex items-center gap-4 sm:gap-6">
          <Link
            to="/"
            className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
              pathname === '/' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Compass size={16} />
            <span className="hidden sm:inline">Explore</span>
          </Link>
          <Link
            to="/favorites"
            className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
              pathname === '/favorites' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Heart size={16} />
            <span className="hidden sm:inline">My Routes</span>
          </Link>

          {/* Editable location */}
          {editing ? (
            <div className="flex items-center gap-1 bg-muted rounded-full px-2 py-1">
              <MapPin size={12} className="text-muted-foreground flex-shrink-0" />
              <input
                ref={inputRef}
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleSave(); if (e.key === 'Escape') setEditing(false); }}
                placeholder="Enter city..."
                className="bg-transparent text-xs w-24 sm:w-32 outline-none text-foreground placeholder:text-muted-foreground"
              />
              <button onClick={handleSave} className="text-primary hover:text-primary/80 transition-colors">
                <Check size={12} />
              </button>
            </div>
          ) : (
            <button
              onClick={handleEdit}
              className="flex items-center gap-1 text-xs text-muted-foreground bg-muted px-3 py-1.5 rounded-full hover:bg-muted/80 transition-colors group"
            >
              <MapPin size={12} />
              <span>{location?.city || 'Set location'}</span>
              <Pencil size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
