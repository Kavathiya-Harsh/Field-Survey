import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface FavoritesState {
  favoriteIds: string[];
  pinnedIds: string[];
  addFavorite: (id: string) => void;
  removeFavorite: (id: string) => void;
  toggleFavorite: (id: string) => boolean; // returns true if added, false if removed
  isFavorite: (id: string) => boolean;
  togglePin: (id: string) => boolean; // returns true if pinned, false if unpinned
  isPinned: (id: string) => boolean;
  reorderPinned: (fromIndex: number, toIndex: number) => void;
  clearFavorites: () => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favoriteIds: [],
      pinnedIds: [],

      addFavorite: (id) => {
        set((state) => {
          if (state.favoriteIds.includes(id)) return state;
          return { favoriteIds: [id, ...state.favoriteIds] };
        });
      },

      removeFavorite: (id) => {
        set((state) => ({
          favoriteIds: state.favoriteIds.filter((favId) => favId !== id),
          pinnedIds: state.pinnedIds.filter((pinId) => pinId !== id),
        }));
      },

      toggleFavorite: (id) => {
        const state = get();
        const exists = state.favoriteIds.includes(id);
        
        if (exists) {
          set({ 
            favoriteIds: state.favoriteIds.filter((favId) => favId !== id),
            pinnedIds: state.pinnedIds.filter((pinId) => pinId !== id),
          });
          return false;
        } else {
          set({ favoriteIds: [id, ...state.favoriteIds] });
          return true;
        }
      },

      isFavorite: (id) => {
        return get().favoriteIds.includes(id);
      },

      togglePin: (id) => {
        const state = get();
        // Can't pin if not a favorite (or maybe auto-favorite it? Let's auto-favorite it)
        const isFav = state.favoriteIds.includes(id);
        const isPin = state.pinnedIds.includes(id);

        if (isPin) {
          set({ pinnedIds: state.pinnedIds.filter((pinId) => pinId !== id) });
          return false;
        } else {
          set({ 
            pinnedIds: [id, ...state.pinnedIds],
            favoriteIds: isFav ? state.favoriteIds : [id, ...state.favoriteIds]
          });
          return true;
        }
      },

      isPinned: (id) => {
        return get().pinnedIds.includes(id);
      },

      reorderPinned: (fromIndex, toIndex) => {
        set((state) => {
          const newPinned = [...state.pinnedIds];
          const [moved] = newPinned.splice(fromIndex, 1);
          newPinned.splice(toIndex, 0, moved);
          return { pinnedIds: newPinned };
        });
      },

      clearFavorites: () => {
        set({ favoriteIds: [], pinnedIds: [] });
      },
    }),
    {
      name: 'smart-favorites-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
