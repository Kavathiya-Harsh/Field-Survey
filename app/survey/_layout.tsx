import { Stack } from 'expo-router';

export default function SurveyLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="location-modal" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
    </Stack>
  );
}
