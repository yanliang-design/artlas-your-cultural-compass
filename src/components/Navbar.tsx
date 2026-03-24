import { Link, useLocation } from 'react-router-dom';
import { MapPin, Heart, Compass } from 'lucide-react';
import { useApp } from '@/context/AppContext';

const Navbar = () => {
  const { location } = useApp();
  const { pathname } = useLocation();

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
          {location && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground bg-muted px-3 py-1.5 rounded-full">
              <MapPin size={12} />
              {location.city}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
