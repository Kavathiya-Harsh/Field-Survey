import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ClipboardCategory = 'text' | 'survey' | 'contact' | 'location' | 'notes' | 'id' | 'address' | 'phone';

export interface ClipboardItem {
  id: string;
  content: string;
  category: ClipboardCategory;
  label?: string;
  pinned: boolean;
  favorite: boolean;
  copyCount: number;
  createdAt: number;
  updatedAt: number;
}

interface ClipboardState {
  items: ClipboardItem[];
  addItem: (content: string, category?: ClipboardCategory) => void;
  removeItem: (id: string) => void;
  togglePin: (id: string) => void;
  toggleFavorite: (id: string) => void;
  incrementCopy: (id: string) => void;
  updateLabel: (id: string, label: string) => void;
  clearAll: () => void;
}

function detectCategory(content: string): ClipboardCategory {
  const trimmed = content.trim();
  if (/^[\d.]+,\s*[\d.]+$/.test(trimmed)) return 'location';
  if (/^[\d+\-() ]{7,}$/.test(trimmed)) return 'phone';
  if (/^[a-z0-9]{5,10}$/i.test(trimmed)) return 'id';
  if (/\b(street|road|lane|avenue|block|city|zip)\b/i.test(trimmed)) return 'address';
  if (trimmed.length > 100) return 'notes';
  return 'text';
}

export const useClipboardStore = create<ClipboardState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (content, category) => {
        const existing = get().items.find(i => i.content === content);
        if (existing) {
          // Duplicate detection: update timestamp instead of creating new
          set((state) => ({
            items: state.items.map(i =>
              i.id === existing.id
                ? { ...i, updatedAt: Date.now(), copyCount: i.copyCount + 1 }
                : i
            ),
          }));
          return;
        }

        const newItem: ClipboardItem = {
          id: `clip-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
          content,
          category: category || detectCategory(content),
          pinned: false,
          favorite: false,
          copyCount: 1,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };

        set((state) => ({
          items: [newItem, ...state.items].slice(0, 100), // Keep max 100 items
        }));
      },

      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter(i => i.id !== id),
        }));
      },

      togglePin: (id) => {
        set((state) => ({
          items: state.items.map(i =>
            i.id === id ? { ...i, pinned: !i.pinned } : i
          ),
        }));
      },

      toggleFavorite: (id) => {
        set((state) => ({
          items: state.items.map(i =>
            i.id === id ? { ...i, favorite: !i.favorite } : i
          ),
        }));
      },

      incrementCopy: (id) => {
        set((state) => ({
          items: state.items.map(i =>
            i.id === id ? { ...i, copyCount: i.copyCount + 1, updatedAt: Date.now() } : i
          ),
        }));
      },

      updateLabel: (id, label) => {
        set((state) => ({
          items: state.items.map(i =>
            i.id === id ? { ...i, label } : i
          ),
        }));
      },

      clearAll: () => set({ items: [] }),
    }),
    {
      name: 'smart-clipboard-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
