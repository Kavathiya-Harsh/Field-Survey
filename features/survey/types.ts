export type Priority = 'low' | 'medium' | 'high';

export interface LocationData {
  latitude: number;
  longitude: number;
  accuracy: number | null;
  address?: string;
  method?: 'gps' | 'search' | 'map' | 'manual' | 'favorite' | 'recent';
  addressDetails?: {
    country?: string;
    state?: string;
    district?: string;
    city?: string;
    village?: string;
    postalCode?: string;
    street?: string;
    landmark?: string;
    formattedAddress?: string;
  };
  timestamp?: number;
}

export interface ContactData {
  id: string;
  name: string;
  phoneNumber?: string;
}

export interface PhotoData {
  id: string;
  uri: string;
  capturedAt: number;
  location?: LocationData;
  size?: number;
  width?: number;
  height?: number;
}

export interface Survey {
  id: string;
  surveyNumber: string;
  siteName: string;
  clientName: string;
  description: string;
  priority: Priority;
  date: string;
  notes?: string;
  photoUri?: string; // Legacy — kept for backward compat
  photos: PhotoData[];
  location?: LocationData;
  contact?: ContactData;
  status: 'pending' | 'completed';
  createdAt: number;
  updatedAt: number;
}
