import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Artwork, SavedRoute } from '@/data/mockData';

interface Location {
  lat: number;
  lng: number;
  city: string;
}

interface Preferences {
  text: string;
  feelings: string[];
  themes: string[];
  types: string[];
}

interface AppContextType {
  location: Location | null;
  setLocation: (loc: Location | null) => void;
  locationDenied: boolean;
  setLocationDenied: (denied: boolean) => void;
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  preferences: Preferences;
  setPreferences: (prefs: Preferences) => void;
  selectedArtworks: Artwork[];
  toggleArtwork: (artwork: Artwork) => void;
  clearSelection: () => void;
  savedRoutes: SavedRoute[];
  saveRoute: (route: SavedRoute) => void;
  deleteRoute: (id: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [location, setLocationState] = useState<Location | null>(null);
  const [locationDenied, setLocationDenied] = useState(false);
  const [selectedCity, setSelectedCityState] = useState<string>(() => {
    try {
      return localStorage.getItem('artlas-city') || '';
    } catch { return ''; }
  });
  const [preferences, setPreferences] = useState<Preferences>({
    text: '', feelings: [], themes: [], types: [],
  });
  const [selectedArtworks, setSelectedArtworks] = useState<Artwork[]>([]);
  const [savedRoutes, setSavedRoutes] = useState<SavedRoute[]>(() => {
    try {
      const saved = localStorage.getItem('artlas-routes');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  // Persist selectedCity
  const setSelectedCity = (city: string) => {
    setSelectedCityState(city);
    try { localStorage.setItem('artlas-city', city); } catch {}
  };

  // When location is set, also update selectedCity
  const setLocation = (loc: Location | null) => {
    setLocationState(loc);
    if (loc?.city) {
      setSelectedCity(loc.city);
    }
  };

  useEffect(() => {
    localStorage.setItem('artlas-routes', JSON.stringify(savedRoutes));
  }, [savedRoutes]);

  const toggleArtwork = (artwork: Artwork) => {
    setSelectedArtworks(prev =>
      prev.find(a => a.id === artwork.id)
        ? prev.filter(a => a.id !== artwork.id)
        : [...prev, artwork]
    );
  };

  const clearSelection = () => setSelectedArtworks([]);

  const saveRoute = (route: SavedRoute) => setSavedRoutes(prev => [route, ...prev]);
  const deleteRoute = (id: string) => setSavedRoutes(prev => prev.filter(r => r.id !== id));

  return (
    <AppContext.Provider value={{
      location, setLocation, locationDenied, setLocationDenied,
      selectedCity, setSelectedCity,
      preferences, setPreferences,
      selectedArtworks, toggleArtwork, clearSelection,
      savedRoutes, saveRoute, deleteRoute,
    }}>
      {children}
    </AppContext.Provider>
  );
};
