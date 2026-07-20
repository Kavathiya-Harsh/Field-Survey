import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Platform, KeyboardAvoidingView, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Navigation, Search, Map, Crosshair, Star, Clock, X } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing } from '@/theme';
import { useLocation } from '@/features/location/hooks/useLocation';
import { useLocationStore } from '@/features/location/store/locationStore';
import { LocationData, LocationMethod, Coordinates } from '@/features/location/types';

import { MapPicker } from '@/features/location/components/MapPicker';
import { SearchLocation } from '@/features/location/components/SearchLocation';
import { CoordinateInput } from '@/features/location/components/CoordinateInput';
import { FavoriteLocations } from '@/features/location/components/FavoriteLocations';
import { RecentLocations } from '@/features/location/components/RecentLocations';
import { Button } from '@/components/ui/Button';
import { Toast } from '@/components/ui/Toast';
import { Header } from '@/components/ui/Header';
import { Ionicons } from '@expo/vector-icons';
import { useSurveyStore } from '@/store/survey.store';

const TABS = [
  { id: 'gps', icon: Navigation, label: 'Current GPS' },
  { id: 'search', icon: Search, label: 'Search' },
  { id: 'map', icon: Map, label: 'Map' },
  { id: 'manual', icon: Crosshair, label: 'Coordinates' },
  { id: 'favorite', icon: Star, label: 'Favorites' },
  { id: 'recent', icon: Clock, label: 'Recent' },
] as const;

export default function LocationModalScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState<LocationMethod>('gps');
  
  const { location, setLocation, isLoading, error, fetchGpsLocation, searchByAddress, handleLocationSet } = useLocation();
  const { addFavorite } = useLocationStore();
  const { pendingLocation, setPendingLocation } = useSurveyStore(); // We'll need to pass the location back via global state or params

  const [toastMsg, setToastMsg] = useState('');

  const handleConfirm = () => {
    if (location) {
      setPendingLocation(location);
      router.back();
    } else {
      setToastMsg('Please select a location first');
    }
  };

  const handleSaveFavorite = () => {
    if (location) {
      addFavorite({
        ...location,
        name: location.addressDetails?.formattedAddress || location.address || 'Saved Location',
      });
      setToastMsg('Saved to Favorites!');
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'gps':
        return (
          <View style={styles.tabContent}>
            <View style={styles.gpsContainer}>
              <View style={[styles.gpsCircle, { backgroundColor: colors.primary + '15' }]}>
                <Navigation size={48} color={colors.primary} />
              </View>
              <Text style={[Typography.styles.h3, { color: colors.text, marginTop: Spacing.xl }]}>
                Current Location
              </Text>
              <Text style={[Typography.styles.body, { color: colors.textSecondary, textAlign: 'center', marginTop: Spacing.sm }]}>
                Use your device's GPS to precisely pinpoint your current position.
              </Text>
              <Button
                title="Get Location"
                onPress={fetchGpsLocation}
                loading={isLoading}
                style={{ marginTop: Spacing.xl, width: '100%' }}
                leftIcon={<Navigation size={20} color="#FFF" />}
              />
            </View>
          </View>
        );
      case 'search':
        return <SearchLocation onSearch={searchByAddress} isLoading={isLoading} />;
      case 'map':
        return (
          <MapPicker 
            initialLocation={location ? { latitude: location.latitude, longitude: location.longitude } : undefined} 
            onConfirm={(coords) => handleLocationSet(coords, 'map')}
            isLoading={isLoading}
          />
        );
      case 'manual':
        return (
          <CoordinateInput 
            onConfirm={(coords) => handleLocationSet(coords, 'manual')}
            isLoading={isLoading}
          />
        );
      case 'favorite':
        return (
          <FavoriteLocations 
            onSelect={(loc) => setLocation(loc)} 
          />
        );
      case 'recent':
        return (
          <RecentLocations 
            onSelect={(loc) => setLocation(loc)} 
          />
        );
      default:
        return null;
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header
        title="Location Center"
        elevated
        leftElement={
          <Ionicons name="close" size={24} color={colors.text} onPress={() => router.back()} />
        }
      />
      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

        {/* Tabs */}
        <View style={styles.tabsWrapper}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsContainer}>
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              const Icon = tab.icon;
              return (
                <TouchableOpacity
                  key={tab.id}
                  style={[
                    styles.tab,
                    isActive ? { backgroundColor: colors.primary } : { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }
                  ]}
                  onPress={() => setActiveTab(tab.id as LocationMethod)}
                >
                  <Icon size={16} color={isActive ? '#FFF' : colors.textSecondary} style={{ marginRight: 6 }} />
                  <Text style={[Typography.styles.caption, { color: isActive ? '#FFF' : colors.textSecondary, fontWeight: isActive ? '600' : '400' }]}>
                    {tab.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Content Area */}
        <View style={styles.contentArea}>
          {renderContent()}
        </View>

        {/* Selected Location Preview */}
        {location && (
          <View style={[styles.previewContainer, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
            <View style={styles.previewHeader}>
              <View style={styles.previewInfo}>
                <Text style={[Typography.styles.caption, { color: colors.primary, fontWeight: 'bold', marginBottom: 4 }]}>
                  {(location.method || 'gps').toUpperCase()} LOCATION
                </Text>
                <Text style={[Typography.styles.body, { color: colors.text }]} numberOfLines={2}>
                  {location.addressDetails?.formattedAddress || location.address || 'Unknown Address'}
                </Text>
                <Text style={[Typography.styles.caption, { color: colors.textSecondary, marginTop: 2 }]}>
                  {location.latitude?.toFixed(5)}, {location.longitude?.toFixed(5)}
                </Text>
              </View>
              {activeTab !== 'favorite' && (
                <TouchableOpacity style={[styles.favBtn, { backgroundColor: colors.textTertiary + '20' }]} onPress={handleSaveFavorite}>
                  <Star size={20} color={colors.textSecondary} />
                </TouchableOpacity>
              )}
            </View>
            <Button
              title="Confirm Location"
              onPress={handleConfirm}
              fullWidth
              style={{ marginTop: Spacing.md }}
            />
          </View>
        )}
      </KeyboardAvoidingView>

      <Toast 
        visible={!!error || !!toastMsg} 
        message={error || toastMsg} 
        type={error ? 'error' : 'success'} 
        onHide={() => { setToastMsg(''); }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabsWrapper: {
    paddingVertical: Spacing.sm,
  },
  tabsContainer: {
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 20,
  },
  contentArea: {
    flex: 1,
  },
  tabContent: {
    flex: 1,
    padding: Spacing.md,
  },
  gpsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xxl,
  },
  gpsCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewContainer: {
    padding: Spacing.md,
    borderTopWidth: 1,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 8,
  },
  previewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  previewInfo: {
    flex: 1,
    marginRight: Spacing.md,
  },
  favBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
