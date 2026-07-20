import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile, defaultProfile } from '@/features/profile/types';

interface ProfileState {
  profile: UserProfile;
  isProfileComplete: boolean;
  updateProfile: (updates: Partial<UserProfile>) => void;
  resetProfile: () => void;
}

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      profile: defaultProfile,
      isProfileComplete: false,
      updateProfile: (updates) =>
        set((state) => {
          const newProfile = { ...state.profile, ...updates };
          const isComplete = Boolean(
            newProfile.firstName &&
            newProfile.lastName &&
            newProfile.email &&
            newProfile.phone &&
            newProfile.jobTitle
          );
          return {
            profile: newProfile,
            isProfileComplete: isComplete,
          };
        }),
      resetProfile: () => set({ profile: defaultProfile, isProfileComplete: false }),
    }),
    {
      name: 'survey-profile-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
