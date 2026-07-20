import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Survey } from '@/features/survey/types';

interface SurveyState {
  surveys: Survey[];
  draft: Partial<Survey> | null;
  addSurvey: (survey: Omit<Survey, 'id' | 'createdAt' | 'updatedAt' | 'status'> & { status?: 'pending' | 'completed' }) => void;
  updateSurvey: (id: string, data: Partial<Survey>) => void;
  deleteSurvey: (id: string) => void;
  setDraft: (draft: Partial<Survey> | null) => void;
  clearHistory: () => void;
  pendingLocation: import('@/features/location/types').LocationData | null;
  setPendingLocation: (location: import('@/features/location/types').LocationData | null) => void;
}

const MOCK_SURVEYS: Survey[] = [
  {
    id: 's-001',
    surveyNumber: 'SVY-1001',
    siteName: 'Downtown Highrise Inspection',
    clientName: 'Apex Construction',
    description: 'Quarterly safety inspection for the new downtown commercial tower project.',
    priority: 'high',
    date: new Date().toISOString(),
    status: 'pending',
    createdAt: Date.now() - 1000 * 60 * 60 * 2, 
    updatedAt: Date.now() - 1000 * 60 * 30,
    photos: [
      { id: 'p1', uri: 'https://images.unsplash.com/photo-1541888081622-6b93946a41f6?q=80&w=800&auto=format&fit=crop', capturedAt: Date.now() },
      { id: 'p2', uri: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop', capturedAt: Date.now() }
    ],
    location: {
      latitude: 40.7128,
      longitude: -74.0060,
      accuracy: 10,
      addressDetails: { city: 'New York', formattedAddress: '123 Wall St, New York, NY' }
    },
    contact: { id: 'c1', name: 'John Doe', phoneNumber: '+1 555-0198' }
  },
  {
    id: 's-002',
    surveyNumber: 'SVY-1002',
    siteName: 'Suburban Residential Check',
    clientName: 'Oasis Homes',
    description: 'Foundation and framing inspection for phase 2.',
    priority: 'medium',
    date: new Date().toISOString(),
    status: 'completed',
    createdAt: Date.now() - 1000 * 60 * 60 * 48,
    updatedAt: Date.now() - 1000 * 60 * 60 * 40,
    photos: [
      { id: 'p3', uri: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop', capturedAt: Date.now() }
    ],
    location: {
      latitude: 34.0522,
      longitude: -118.2437,
      accuracy: 5,
      addressDetails: { city: 'Los Angeles', formattedAddress: '456 Hollywood Blvd, CA' }
    },
    contact: { id: 'c2', name: 'Jane Smith', phoneNumber: '+1 555-0200' }
  },
  {
    id: 's-003',
    surveyNumber: 'SVY-1003',
    siteName: 'Industrial Park Audit',
    clientName: 'Global Logistics',
    description: 'Annual environmental compliance check.',
    priority: 'low',
    date: new Date().toISOString(),
    status: 'pending',
    createdAt: Date.now() - 1000 * 60 * 60 * 120,
    updatedAt: Date.now() - 1000 * 60 * 60 * 100,
    photos: [],
    location: {
      latitude: 41.8781,
      longitude: -87.6298,
      accuracy: 15,
      addressDetails: { city: 'Chicago', formattedAddress: '789 Industrial Pkwy, IL' }
    }
  }
];

function migrateSurveys(surveys: any[]): Survey[] {
  return surveys.map((s) => {
    if (!s.photos) {
      const photos = s.photoUri
        ? [{ id: 'legacy-0', uri: s.photoUri, capturedAt: s.createdAt || Date.now() }]
        : [];
      return { ...s, photos, surveyNumber: s.surveyNumber || `#${s.id.slice(0,6)}` };
    }
    return { ...s, surveyNumber: s.surveyNumber || `#${s.id.slice(0,6)}` };
  });
}

export const useSurveyStore = create<SurveyState>()(
  persist(
    (set, get) => ({
      surveys: MOCK_SURVEYS,
      draft: null,
      pendingLocation: null,
      setPendingLocation: (location) => set({ pendingLocation: location }),
      
      addSurvey: (surveyData) => {
        const newSurvey: Survey = {
          status: 'pending',
          ...surveyData,
          surveyNumber: surveyData.surveyNumber || `SVY-${Math.floor(Math.random() * 10000)}`,
          photos: surveyData.photos || [],
          id: Math.random().toString(36).substring(2, 9),
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };
        
        set((state) => ({
          surveys: [newSurvey, ...state.surveys],
          draft: null, // clear draft upon successful creation
        }));
      },
      
      updateSurvey: (id, data) => {
        set((state) => ({
          surveys: state.surveys.map((survey) =>
            survey.id === id
              ? { ...survey, ...data, updatedAt: Date.now() }
              : survey
          ),
        }));
      },
      
      deleteSurvey: (id) => {
        set((state) => ({
          surveys: state.surveys.filter((survey) => survey.id !== id),
        }));
      },
      
      setDraft: (draft) => set({ draft }),
      
      clearHistory: () => set({ surveys: [] }),
    }),
    {
      name: 'smart-survey-storage',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.surveys = migrateSurveys(state.surveys);
          // If empty, initialize with MOCK_SURVEYS for demo purposes
          if (state.surveys.length === 0) {
            state.surveys = MOCK_SURVEYS;
          }
        }
      },
    }
  )
);
