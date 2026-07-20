import React from 'react';
import { View, StyleSheet, Text, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { MapPin, ChevronRight, Navigation } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';
import { useLocationStore } from '@/features/location/store/locationStore';
import { MiniMapPreview } from '@/features/history/components/MiniMapPreview';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const SavedLocationSection = () => {
  const { colors, isDark } = useTheme();
  const router = useRouter();
  const locations = useLocationStore((state) => state.recentLocations) || [];

  if (locations.length === 0) return null;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[Typography.styles.h3, { color: colors.text, marginHorizontal: Spacing.lg }]}>
          Saved Locations
        </Text>
        <Pressable onPress={() => router.push('/(drawer)/location')} style={styles.viewAllBtn}>
          <Text style={[Typography.styles.caption, { color: colors.primary, marginRight: 2 }]}>View All</Text>
          <ChevronRight size={14} color={colors.primary} />
        </Pressable>
      </View>
      
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {locations.slice(0, 5).map((loc, index) => (
          <AnimatedPressable
            key={index}
            entering={FadeInRight.delay(index * 100).springify()}
            style={[styles.card, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm }]}
          >
            <View style={styles.mapWrapper}>
               <MiniMapPreview 
                 latitude={loc.latitude} 
                 longitude={loc.longitude} 
                 height={100}
               />
            </View>
            <View style={styles.cardContent}>
              <Text style={[Typography.styles.body, { color: colors.text, fontWeight: '600' }]} numberOfLines={2}>
                {loc.addressDetails?.formattedAddress || loc.address || 'Unknown Address'}
              </Text>
              
              <View style={styles.statusRow}>
                <Navigation size={12} color={colors.primary} style={{ marginRight: 4 }} />
                <Text style={[Typography.styles.caption, { color: colors.textSecondary, fontSize: 10 }]}>
                  {loc.latitude.toFixed(4)}, {loc.longitude.toFixed(4)}
                </Text>
              </View>
            </View>
          </AnimatedPressable>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: Spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
    paddingRight: Spacing.lg,
  },
  viewAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scrollContent: {
    paddingLeft: Spacing.lg,
    paddingRight: Spacing.md,
  },
  card: {
    width: 220,
    marginRight: Spacing.md,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
    overflow: 'hidden',
  },
  mapWrapper: {
    width: '100%',
    height: 100,
    backgroundColor: '#e2e8f0', // placeholder bg
  },
  cardContent: {
    padding: Spacing.md,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xs,
  }
});
