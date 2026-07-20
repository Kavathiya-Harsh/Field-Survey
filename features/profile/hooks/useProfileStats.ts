import { useMemo } from 'react';
import { useSurveyStore } from '@/store/survey.store';
import { useFavoritesStore } from '@/features/favorites/store/favorites.store';
import { useLocationStore } from '@/features/location/store/locationStore';
import { ProfileStats } from '../types';

export const useProfileStats = (): ProfileStats => {
  const surveys = useSurveyStore((state) => state.surveys) || [];
  const favoriteIds = useFavoritesStore((state) => state.favoriteIds) || [];
  const locationFavorites = useLocationStore((state) => state.favorites) || [];
  const locationRecents = useLocationStore((state) => state.recents) || [];

  return useMemo(() => {
    const completed = surveys.filter((s) => s.status === 'completed');
    const pending = surveys.filter((s) => s.status === 'pending');
    
    // Count photos
    const totalPhotos = surveys.reduce((acc, survey) => {
      return acc + (survey.photos?.length || 0);
    }, 0);

    // Today's surveys
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todaysSurveys = surveys.filter((s) => {
      if (!s.createdAt) return false;
      return new Date(s.createdAt) >= today;
    }).length;

    // Calculate mock streak and productivity based on surveys
    const productivityScore = Math.min(100, (completed.length * 10) + (pending.length * 5));
    const streakDays = todaysSurveys > 0 ? 3 : 2;

    return {
      completedSurveys: completed.length,
      pendingSurveys: pending.length,
      draftSurveys: surveys.length - (completed.length + pending.length),
      favoriteSurveys: favoriteIds.length,
      todaysSurveys,
      photosCaptured: totalPhotos,
      locationsSaved: locationFavorites.length + locationRecents.length,
      clipboardUsage: 0,
      avgCompletionTime: '24m',
      productivityScore,
      streakDays,
    };
  }, [surveys, favoriteIds, locationFavorites, locationRecents]);
};
