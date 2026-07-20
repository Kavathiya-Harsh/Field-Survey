import React from 'react';
import { LocationDetailScreen } from '../../features/history/screens/LocationDetailScreen';
import { useLocalSearchParams } from 'expo-router';

export default function SurveyLocationDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  
  return <LocationDetailScreen id={id} />;
}
