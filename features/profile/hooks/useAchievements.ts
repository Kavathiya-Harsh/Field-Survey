import { useMemo } from 'react';
import { useProfileStats } from './useProfileStats';
import { Achievement } from '../types';

export const useAchievements = (): Achievement[] => {
  const stats = useProfileStats();

  return useMemo(() => {
    const achievements: Achievement[] = [
      {
        id: 'a1',
        title: 'First Survey',
        description: 'Completed your first survey',
        iconName: 'Award',
        progress: Math.min(1, stats.completedSurveys),
        maxProgress: 1,
        isCompleted: stats.completedSurveys >= 1,
      },
      {
        id: 'a2',
        title: 'Survey Master',
        description: 'Complete 100 surveys',
        iconName: 'Star',
        progress: Math.min(100, stats.completedSurveys),
        maxProgress: 100,
        isCompleted: stats.completedSurveys >= 100,
      },
      {
        id: 'a3',
        title: 'Location Explorer',
        description: 'Save 50 locations',
        iconName: 'MapPin',
        progress: Math.min(50, stats.locationsSaved),
        maxProgress: 50,
        isCompleted: stats.locationsSaved >= 50,
      },
      {
        id: 'a4',
        title: 'Photo Enthusiast',
        description: 'Capture 500 photos',
        iconName: 'Camera',
        progress: Math.min(500, stats.photosCaptured),
        maxProgress: 500,
        isCompleted: stats.photosCaptured >= 500,
      },
      {
        id: 'a5',
        title: '7-Day Streak',
        description: 'Be active for 7 days in a row',
        iconName: 'Activity',
        progress: Math.min(7, stats.streakDays),
        maxProgress: 7,
        isCompleted: stats.streakDays >= 7,
      },
    ];

    return achievements;
  }, [stats]);
};
