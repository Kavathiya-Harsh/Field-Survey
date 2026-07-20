import { create } from 'zustand';

interface CameraState {
  capturedPhotoUri: string | null;
  captureTimestamp: number | null;
  hasPermission: boolean | null;
  
  setPhoto: (uri: string) => void;
  setPermission: (status: boolean) => void;
  retakePhoto: () => void;
  deletePhoto: () => void;
  resetCamera: () => void;
}

export const useCameraStore = create<CameraState>((set) => ({
  capturedPhotoUri: null,
  captureTimestamp: null,
  hasPermission: null,
  
  setPhoto: (uri) => set({ capturedPhotoUri: uri, captureTimestamp: Date.now() }),
  
  setPermission: (status) => set({ hasPermission: status }),
  
  retakePhoto: () => set({ capturedPhotoUri: null, captureTimestamp: null }),
  
  deletePhoto: () => set({ capturedPhotoUri: null, captureTimestamp: null }),
  
  resetCamera: () => set({ capturedPhotoUri: null, captureTimestamp: null }),
}));
