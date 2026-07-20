import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ThemeMode = 'light' | 'dark' | 'system';

interface SettingsState {
  theme: ThemeMode;
  notificationsEnabled: boolean;
  savePhotosToGallery: boolean;
  language: string;
  
  setTheme: (theme: ThemeMode) => void;
  toggleNotifications: () => void;
  toggleSavePhotos: () => void;
  setLanguage: (lang: string) => void;
  
  clearAppData: () => Promise<void>;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'system',
      notificationsEnabled: true,
      savePhotosToGallery: false,
      language: 'en',
      
      setTheme: (theme) => set({ theme }),
      
      toggleNotifications: () => set((state) => ({ notificationsEnabled: !state.notificationsEnabled })),

      toggleSavePhotos: () => set((state) => ({ savePhotosToGallery: !state.savePhotosToGallery })),
      
      setLanguage: (language) => set({ language }),
      
      clearAppData: async () => {
        try {
          // A true factory reset wipes all AsyncStorage
          await AsyncStorage.clear();
          // Reset local state to defaults
          set({
            theme: 'system',
            notificationsEnabled: true,
            savePhotosToGallery: false,
            language: 'en'
          });
        } catch (error) {
          console.error("Failed to clear app data", error);
        }
      }
    }),
    {
      name: 'smart-survey-settings',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
