import React, { useMemo, useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Text, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useSurveyStore } from '@/store/survey.store';
import { useLocationStore } from '@/features/location/store/locationStore';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing } from '@/theme';
import { Toast } from '@/components/ui/Toast';

// Hooks
import { useMapActions } from '../hooks/useMapActions';

// Components
import { HeroMap } from '../components/HeroMap'; // Expo Router will pick .web.tsx automatically on Web
import { LocationInfoCard } from '../components/LocationInfoCard';
import { SurveyMetadataCard } from '../components/SurveyMetadataCard';
import { CoordinateCard } from '../components/CoordinateCard';
import { MapActionGrid } from '../components/MapActionGrid';
import { LocationTimeline } from '../components/LocationTimeline';

export const LocationDetailScreen = ({ id }: { id?: string }) => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  
  // Data
  const { surveys } = useSurveyStore();
  const { addFavorite: addFavoriteLocation } = useLocationStore();
  const survey = useMemo(() => surveys.find(s => s.id === id), [surveys, id]);
  
  // State & Actions
  const [toastMsg, setToastMsg] = useState('');
  const mapActions = useMapActions();

  if (!survey || !survey.location) {
    return (
      <SafeAreaView style={[styles.centered, { backgroundColor: colors.background }]}>
        <Ionicons name="map-outline" size={48} color={colors.textTertiary} />
        <Text style={[Typography.styles.h3, { color: colors.textTertiary, marginTop: Spacing.md }]}>Location data unavailable</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={{ color: colors.primary, fontWeight: '600' }}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const { location } = survey;

  const handleCopy = async (text: string) => {
    await mapActions.copyToClipboard(text);
    setToastMsg('Copied to clipboard');
  };

  const handleNavigate = () => {
    if (Platform.OS === 'ios') {
      mapActions.openInAppleMaps(location.latitude, location.longitude, survey.siteName);
    } else {
      mapActions.openInGoogleMaps(location.latitude, location.longitude, survey.siteName);
    }
  };

  const handleShare = () => {
    mapActions.shareLocation(
      location.latitude, 
      location.longitude, 
      location.addressDetails?.formattedAddress || location.address || 'Unknown Address', 
      survey.siteName || 'Survey Location'
    );
  };

  const handleSaveFavorite = () => {
    addFavoriteLocation({
      latitude: location.latitude,
      longitude: location.longitude,
      address: location.addressDetails?.formattedAddress || location.address || '',
      name: survey.siteName || 'Survey Location',
    });
    setToastMsg('Location saved to favorites');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      
      {/* Floating Back Button */}
      <View style={[styles.floatingNav, { top: insets.top || Spacing.md }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconCircle}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* HERO MAP */}
        <Animated.View entering={FadeIn.duration(400)}>
          <HeroMap 
            latitude={location.latitude} 
            longitude={location.longitude} 
            title={survey.siteName}
            address={location.addressDetails?.formattedAddress || location.address}
          />
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(200).springify()} style={styles.content}>
          <MapActionGrid 
            onNavigate={handleNavigate}
            onCopyAddress={() => handleCopy(location.addressDetails?.formattedAddress || location.address || '')}
            onShare={handleShare}
            onSaveFavorite={handleSaveFavorite}
          />
          
          <View style={styles.section}>
            <LocationInfoCard 
              address={location.addressDetails?.formattedAddress || location.address}
              accuracy={location.accuracy}
              timestamp={location.timestamp}
              delay={100}
            />
          </View>

          <View style={styles.section}>
            <CoordinateCard 
              latitude={location.latitude}
              longitude={location.longitude}
              onCopy={handleCopy}
              delay={200}
            />
          </View>

          <View style={styles.section}>
            <SurveyMetadataCard 
              surveyId={survey.id}
              surveyName={survey.siteName || 'Unnamed Site'}
              clientName={survey.clientName || 'No Client'}
              priority={survey.priority}
              delay={300}
            />
          </View>

          <View style={styles.section}>
            <LocationTimeline 
              locationCapturedAt={location.timestamp}
              surveyCreatedAt={new Date(survey.createdAt).getTime()}
              surveyUpdatedAt={survey.updatedAt ? new Date(survey.updatedAt).getTime() : null}
              delay={400}
            />
          </View>

        </Animated.View>
      </ScrollView>

      <Toast 
        visible={!!toastMsg}
        message={toastMsg}
        type="success"
        onHide={() => setToastMsg('')}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  backBtn: {
    marginTop: Spacing.xl,
    padding: Spacing.md
  },
  floatingNav: {
    position: 'absolute',
    left: Spacing.lg,
    zIndex: 10,
    elevation: 5,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  scrollContent: {
    paddingBottom: Spacing.xxxl,
  },
  content: {
    paddingTop: Spacing.md,
  },
  section: {
    marginTop: Spacing.xl,
  }
});
