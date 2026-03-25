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
      <div className="min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center px-4 text-center">
        <p className="editorial-label mb-4">Saved routes</p>
        <h1 className="font-display text-3xl font-semibold mb-3">Nothing saved yet</h1>
        <p className="text-muted-foreground mb-6 text-sm max-w-sm">
          When you save a route, it'll appear here for future reference.
        </p>
        <Button onClick={() => navigate('/')}>Start exploring</Button>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-3.5rem)] px-4 py-8 max-w-3xl mx-auto">
      <div className="mb-8">
        <p className="editorial-label mb-3">Your collection</p>
        <h1 className="font-display text-3xl md:text-4xl font-semibold">Saved Routes</h1>
      </div>

      <div className="space-y-4">
        {savedRoutes.map((route) => (
          <div
            key={route.id}
            className="card-elevated p-5 hover-lift"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-display text-lg font-semibold">{route.name}</h3>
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
              <span>{route.stops.length} {route.stops.length === 1 ? 'stop' : 'stops'}</span>
            </div>

            <div className="space-y-1 mb-4">
              {route.stops.map((stop, si) => (
                <p key={si} className="text-sm text-foreground">
                  <span className="text-muted-foreground mr-1">{si + 1}.</span> {stop.museum}
                  <span className="text-muted-foreground"> · {stop.artworks.length} works</span>
                </p>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {route.stops.flatMap(s => s.artworks).slice(0, 4).map((artwork, ai) => (
                  <img
                    key={artwork.id + ai}
                    src={artwork.image}
                    alt={artwork.title}
                    className="w-8 h-8 rounded-full object-cover border-2 border-card"
                    style={{ zIndex: 4 - ai }}
                  />
                ))}
              </div>
              <button
                onClick={() => navigate('/route')}
                className="text-sm font-medium text-primary hover:text-primary/80 transition-colors flex items-center gap-1 ml-auto"
              >
                View route <ArrowRight size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;
