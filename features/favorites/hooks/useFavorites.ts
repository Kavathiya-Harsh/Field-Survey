import { useMemo } from 'react';
import { useSurveyStore } from '@/store/survey.store';
import { useFavoritesStore } from '../store/favorites.store';
import { Survey } from '@/features/survey/types';

export const useFavorites = () => {
  const { surveys } = useSurveyStore();
  const { favoriteIds, pinnedIds, toggleFavorite, togglePin, isFavorite, isPinned, removeFavorite } = useFavoritesStore();

  const favoriteSurveys = useMemo(() => {
    // Map IDs to actual survey objects and filter out any that might have been deleted
    const favs = favoriteIds
      .map((id) => surveys.find((s) => s.id === id))
      .filter((s): s is Survey => s !== undefined);

    // Sort: Pinned first, then by updated date
    return favs.sort((a, b) => {
      const aPinned = pinnedIds.includes(a.id);
      const bPinned = pinnedIds.includes(b.id);
      
      if (aPinned && !bPinned) return -1;
      if (!aPinned && bPinned) return 1;
      
      // If both are pinned or both are unpinned, sort by update time (latest first)
      return (b.updatedAt || 0) - (a.updatedAt || 0);
    });
  }, [surveys, favoriteIds, pinnedIds]);

  const stats = useMemo(() => {
    return {
      total: favoriteSurveys.length,
      completed: favoriteSurveys.filter(s => s.status === 'completed').length,
      pending: favoriteSurveys.filter(s => s.status === 'pending').length,
      highPriority: favoriteSurveys.filter(s => s.priority === 'high').length,
      recentlyAdded: favoriteSurveys.filter(s => {
        // Just an example: updated within last 24h
        return s.updatedAt && (Date.now() - s.updatedAt < 24 * 60 * 60 * 1000);
      }).length,
    };
  }, [favoriteSurveys]);

  return {
    favoriteSurveys,
    stats,
    toggleFavorite,
    togglePin,
    isFavorite,
    isPinned,
    removeFavorite,
    favoriteCount: favoriteSurveys.length,
  };
};
