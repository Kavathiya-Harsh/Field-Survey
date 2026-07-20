import { create } from 'zustand';

interface LocationState {
  latitude: number | null;
  longitude: number | null;
  address: string | null;
  accuracy: number | null;
  hasPermission: boolean | null;
  
  setLocation: (lat: number, lng: number, acc: number | null) => void;
  setAddress: (address: string) => void;
  setPermission: (status: boolean) => void;
  resetLocation: () => void;
}

export const useLocationStore = create<LocationState>((set) => ({
  latitude: null,
  longitude: null,
  address: null,
  accuracy: null,
  hasPermission: null,
  
  setLocation: (lat, lng, acc) => set({ latitude: lat, longitude: lng, accuracy: acc }),
  
  setAddress: (address) => set({ address }),
  
  setPermission: (status) => set({ hasPermission: status }),
  
  resetLocation: () => set({ latitude: null, longitude: null, address: null, accuracy: null }),
}));
