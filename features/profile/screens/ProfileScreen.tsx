import React, { useState } from 'react';
import { View, StyleSheet, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Spacing } from '@/theme';
import { useProfileStore } from '@/store/profile.store';

// Import New Hooks
import { useProfileStats } from '../hooks/useProfileStats';

// Import New Components
import { ProfileHero } from '../components/ProfileHero';
import { ProfileCompletionCard } from '../components/ProfileCompletionCard';
import { ProfileStats } from '../components/ProfileStats';
import { QuickActionGrid } from '../components/QuickActionGrid';
import { SurveyAnalytics } from '../components/SurveyAnalytics';
import { RecentActivity } from '../components/RecentActivity';
import { FavoriteSurveySection } from '../components/FavoriteSurveySection';
import { SavedLocationSection } from '../components/SavedLocationSection';
import { AchievementSection } from '../components/AchievementSection';
import { AccountSettings } from '../components/AccountSettings';
import { SecurityCenter } from '../components/SecurityCenter';
import { SupportSection } from '../components/SupportSection';
import { LogoutCard } from '../components/LogoutCard';

export const ProfileScreen = () => {
  const { colors } = useTheme();
  const router = useRouter();
  
  // State
  const profile = useProfileStore((state) => state.profile);
  const stats = useProfileStats();

  // Scroll Animation
  const scrollY = useSharedValue(0);
  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      
      {/* Floating Header Actions - Transparent to allow Parallax Header underneath */}
      <View style={styles.floatingHeader}>
        <Ionicons
          name="menu"
          size={28}
          color="#FFFFFF"
          onPress={() => (router as any).toggleDrawer?.()}
          style={styles.headerIcon}
        />
        {/* We can place additional header icons here like search or notification bell if needed */}
      </View>

      <Animated.ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
      >
        <ProfileHero 
          profile={profile} 
          scrollY={scrollY}
          onEditProfile={() => router.push('/edit-profile')}
          onEditPhoto={() => {}}
        />

        <ProfileCompletionCard profile={profile} delay={100} />
        
        <ProfileStats stats={stats} delay={200} />
        
        <QuickActionGrid />
        
        <SurveyAnalytics stats={stats} />
        
        <RecentActivity />
        
        <FavoriteSurveySection />
        
        <SavedLocationSection />
        
        <AchievementSection />
        
        <AccountSettings />
        
        <SecurityCenter />
        
        <SupportSection />
        
        <LogoutCard />

      </Animated.ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  floatingHeader: {
    position: 'absolute',
    top: 50, // Approximate safe area for standard devices, in real app use SafeAreaInsets
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    zIndex: 10,
    pointerEvents: 'box-none',
  },
  headerIcon: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 3,
  },
  scrollContent: {
    paddingBottom: Spacing.xxxl,
  },
});
