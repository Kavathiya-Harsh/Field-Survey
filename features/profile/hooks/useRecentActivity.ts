import { useMemo } from 'react';
import { useSurveyStore } from '@/store/survey.store';
import { useLocationStore } from '@/features/location/store/locationStore';
import { RecentActivityItem } from '../types';

export const useRecentActivity = (): RecentActivityItem[] => {
  const surveys = useSurveyStore((state) => state.surveys) || [];
  const locations = useLocationStore((state) => state.recents) || [];

  return useMemo(() => {
    const activity: RecentActivityItem[] = [];

    // Map surveys to activity
    surveys.forEach((survey) => {
      activity.push({
        id: `activity-s-${survey.id}`,
        type: survey.status === 'completed' ? 'survey_edited' : 'survey_created',
        title: survey.siteName || survey.surveyNumber,
        timestamp: new Date(survey.updatedAt || survey.createdAt || Date.now()).toISOString(),
        status: survey.status,
        iconName: survey.status === 'completed' ? 'CheckCircle' : 'FileText',
      });
    });

    // Map locations to activity
    locations.forEach((loc, idx) => {
      activity.push({
        id: `activity-l-${idx}`,
        type: 'location_added',
        title: loc.address || 'Unknown Location',
        timestamp: new Date(loc.timestamp || Date.now()).toISOString(),
        iconName: 'MapPin',
      });
    });

    // Sort by most recent
    activity.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    return activity.slice(0, 10); // Return top 10 recent activities
  }, [surveys, locations]);
};
