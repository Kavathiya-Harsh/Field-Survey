import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@/hooks/useTheme';

import { ProfileHeader } from '@/components/profile/ProfileHeader';
import { ProfileStats } from '@/components/profile/ProfileStats';
import { AchievementSection } from '@/components/profile/AchievementSection';
import { ActivityOverview } from '@/components/profile/ActivityOverview';
import { PersonalInfoCard } from '@/components/profile/PersonalInfoCard';
import { QuickActions } from '@/components/profile/QuickActions';
import { SettingsSection } from '@/components/profile/SettingsSection';
import { ThemeSelector } from '@/components/profile/ThemeSelector';
import { AppInfoCard } from '@/components/profile/AppInfoCard';
import { LogoutSection } from '@/components/profile/LogoutSection';

export default function ProfileScreen() {
  const { colors } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        bounces={false}
      >
        <ProfileHeader />
        
        <View style={styles.body}>
          <ProfileStats />
          <AchievementSection />
          <ActivityOverview />
          <PersonalInfoCard />
          <QuickActions />
          <SettingsSection />
          <ThemeSelector />
          <AppInfoCard />
          <LogoutSection />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  body: {
    marginTop: -20, // Overlap the header slightly for a premium effect
    zIndex: 1,
  },
});
