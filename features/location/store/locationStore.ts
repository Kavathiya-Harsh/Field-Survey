import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SavedLocation } from '../types';

interface LocationState {
  favorites: SavedLocation[];
  recents: SavedLocation[];
  addFavorite: (location: Omit<SavedLocation, 'id' | 'createdAt'>) => void;
  removeFavorite: (id: string) => void;
  addRecent: (location: Omit<SavedLocation, 'id' | 'createdAt'>) => void;
  clearRecents: () => void;
}

export const useLocationStore = create<LocationState>()(
  persist(
    (set, get) => ({
      favorites: [],
      recents: [],

      addFavorite: (location) => {
        const newFavorite: SavedLocation = {
          ...location,
          id: Math.random().toString(36).substring(2, 9),
          createdAt: Date.now(),
        };
        set({ favorites: [...get().favorites, newFavorite] });
      },

      removeFavorite: (id) => {
        set({ favorites: get().favorites.filter((f) => f.id !== id) });
      },

      addRecent: (location) => {
        const newRecent: SavedLocation = {
          ...location,
          id: Math.random().toString(36).substring(2, 9),
          createdAt: Date.now(),
        };
        // Keep only top 10 recents and avoid exactly matching duplicates (by address or coords)
        const filteredRecents = get().recents.filter(
          (r) => 
            !(r.latitude === location.latitude && r.longitude === location.longitude) &&
            r.address !== location.address
        );
        
        set({ recents: [newRecent, ...filteredRecents].slice(0, 10) });
      },

      clearRecents: () => {
        set({ recents: [] });
      },
    }),
    {
      name: 'location-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
