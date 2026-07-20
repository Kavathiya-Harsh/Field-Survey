import { LocationData as SurveyLocationData } from '../survey/types';

export type LocationMethod = 'gps' | 'search' | 'map' | 'manual' | 'favorite' | 'recent';

export interface SavedLocation extends SurveyLocationData {
  id: string;
  name: string;
  category?: 'Office' | 'Warehouse' | 'Plant' | 'Factory' | 'Client Site' | 'Other';
  createdAt: number;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
  accuracy?: number | null;
}

export interface AddressDetails {
  country?: string;
  state?: string;
  district?: string;
  city?: string;
  village?: string;
  postalCode?: string;
  street?: string;
  landmark?: string;
  formattedAddress?: string;
}

export type LocationData = SurveyLocationData;
