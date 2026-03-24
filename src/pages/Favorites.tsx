import { useNavigate } from 'react-router-dom';
import { Clock, MapPin, Trash2, ArrowRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const Favorites = () => {
  const navigate = useNavigate();
  const { savedRoutes, deleteRoute } = useApp();
  const { toast } = useToast();

  const handleDelete = (id: string) => {
    deleteRoute(id);
    toast({ title: 'Route removed', description: 'You can always create a new one.' });
  };

  if (savedRoutes.length === 0) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 text-center">
        <span className="text-6xl mb-4">📔</span>
        <h1 className="font-handwritten text-4xl font-bold mb-3">Your journal is empty</h1>
        <p className="text-muted-foreground mb-6 max-w-sm">
          When you save a route, it'll appear here like a page in your personal cultural diary.
        </p>
        <Button onClick={() => navigate('/')} className="bg-primary text-primary-foreground">
          Start exploring
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] px-4 py-8 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="font-handwritten text-4xl md:text-5xl font-bold mb-2">My Routes 📔</h1>
        <p className="text-muted-foreground">Your collection of cultural adventures.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {savedRoutes.map((route, i) => (
          <div
            key={route.id}
            className="bg-card rounded-xl border border-border p-5 sticker-shadow hover-lift relative"
            style={{ transform: `rotate(${i % 2 === 0 ? -0.8 : 0.6}deg)` }}
          >
            <div className="absolute -top-2 right-6 w-12 h-5 tape-strip rounded-sm" style={{ transform: 'rotate(2deg)' }} />

            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-handwritten text-xl font-bold">{route.name}</h3>
                <p className="text-xs text-muted-foreground">
                  {new Date(route.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
              <button
                onClick={() => handleDelete(route.id)}
                className="text-muted-foreground hover:text-destructive transition-colors p-1"
              >
                <Trash2 size={14} />
              </button>
            </div>

            <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
              <span className="flex items-center gap-1"><Clock size={12} /> {route.duration}</span>
              <span className="flex items-center gap-1"><MapPin size={12} /> {route.city}</span>
            </div>

            <div className="space-y-1 mb-4">
              {route.stops.map((stop, si) => (
                <p key={si} className="text-sm">
                  <span className="font-handwritten text-base text-primary">{si + 1}.</span> {stop.museum}
                  <span className="text-muted-foreground"> · {stop.artworks.length} works</span>
                </p>
              ))}
            </div>

            {/* Artwork preview thumbnails */}
            <div className="flex -space-x-2 mb-3">
              {route.stops.flatMap(s => s.artworks).slice(0, 4).map((artwork, ai) => (
                <img
                  key={artwork.id + ai}
                  src={artwork.image}
                  alt={artwork.title}
                  className="w-10 h-10 rounded-full object-cover border-2 border-card"
                  style={{ zIndex: 4 - ai }}
                />
              ))}
              {route.stops.flatMap(s => s.artworks).length > 4 && (
                <div className="w-10 h-10 rounded-full bg-muted border-2 border-card flex items-center justify-center text-xs text-muted-foreground">
                  +{route.stops.flatMap(s => s.artworks).length - 4}
                </div>
              )}
            </div>

            <button
              onClick={() => navigate('/route')}
              className="text-sm font-medium text-primary hover:text-primary/80 transition-colors flex items-center gap-1 font-handwritten text-base"
            >
              View route <ArrowRight size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;
