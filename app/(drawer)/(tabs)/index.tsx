import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { useSurveyStore } from '@/store/survey.store';
import { useProfileStore } from '@/store/profile.store';
import { Spacing, Radius } from '@/theme';
import { Skeleton } from '@/components/ui/Skeleton';

import { HeroHeader } from '@/features/dashboard/components/HeroHeader';
import { OverviewCard } from '@/features/dashboard/components/OverviewCard';
import { QuickActions } from '@/features/dashboard/components/QuickActions';
import { PerformanceAnalytics } from '@/features/dashboard/components/PerformanceAnalytics';
import { FavoriteSurveysWidget } from '@/features/dashboard/components/FavoriteSurveysWidget';
import { RecentSurveyList } from '@/features/dashboard/components/RecentSurveyList';
import { InsightCard } from '@/features/dashboard/components/InsightCard';
import { SafetyTipCard } from '@/features/dashboard/components/SafetyTipCard';

const TARGET_SURVEYS = 10;

export default function DashboardScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const surveys = useSurveyStore((state) => state.surveys);
  const profile = useProfileStore((state) => state.profile);
  const fullName = profile.firstName || profile.lastName ? `${profile.firstName} ${profile.lastName}`.trim() : 'User';

  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setLoading(true);
    setTimeout(() => {
      setRefreshing(false);
      setLoading(false);
    }, 1200);
  }, []);

  // Computed metrics
  const todayStr = new Date().toDateString();
  const todaysSurveys = useMemo(() => surveys.filter(s => new Date(s.createdAt).toDateString() === todayStr), [surveys, todayStr]);
  const pendingSurveys = useMemo(() => surveys.filter(s => s.status === 'pending'), [surveys]);
  const completedSurveys = useMemo(() => surveys.filter(s => s.status === 'completed'), [surveys]);
  const highPriority = useMemo(() => surveys.filter(s => s.priority === 'high'), [surveys]);
  const recentSurveys = useMemo(() => surveys.slice(0, 4), [surveys]);
  const completionRate = surveys.length > 0 ? Math.round((completedSurveys.length / surveys.length) * 100) : 0;

  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const weeklySurveys = useMemo(() => surveys.filter(s => new Date(s.createdAt) >= weekAgo).length, [surveys]);

  // Quick Actions
  const quickActions = useMemo(() => [
    { id: 'create', icon: 'add-circle' as const, label: 'New', subtitle: 'Survey', color: colors.primary, onPress: () => router.push('/survey/create') },
    { id: 'history', icon: 'time' as const, label: 'History', subtitle: 'All surveys', color: colors.secondary, onPress: () => router.push('/(drawer)/(tabs)/history') },
    { id: 'favorites', icon: 'star' as const, label: 'Favorites', subtitle: 'Saved', color: '#F59E0B', onPress: () => router.push('/(drawer)/(tabs)/favorites') },
  ], [colors, router]);

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
        <View style={styles.skeletonContainer}>
          <Skeleton height={90} style={[styles.skeleton, { borderRadius: Radius.lg }]} />
          <Skeleton height={140} style={[styles.skeleton, { borderRadius: Radius.card }]} />
          <Skeleton height={100} style={[styles.skeleton, { borderRadius: Radius.card, width: '60%' }]} />
          <Skeleton height={110} style={[styles.skeleton, { borderRadius: Radius.card }]} />
          <Skeleton height={80} style={[styles.skeleton, { borderRadius: Radius.card }]} />
          <Skeleton height={80} style={[styles.skeleton, { borderRadius: Radius.card }]} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
      >
        <HeroHeader userName={fullName} userRole={profile.jobTitle || 'User'} avatarSource={profile.photoUri} />

        <OverviewCard
          todayCompleted={todaysSurveys.length}
          todayTarget={TARGET_SURVEYS}
          pending={pendingSurveys.length}
          highPriority={highPriority.length}
        />

        <QuickActions actions={quickActions} />

        <PerformanceAnalytics
          totalSurveys={surveys.length}
          completedSurveys={completedSurveys.length}
          completionRate={completionRate}
          weeklySurveys={weeklySurveys}
        />

        <FavoriteSurveysWidget delay={400} />

        <RecentSurveyList
          surveys={recentSurveys}
          onSurveyPress={(survey) => router.push(`/survey/details?id=${survey.id}`)}
          onSeeAll={() => router.push('/(drawer)/(tabs)/history')}
        />

        <InsightCard
          totalSurveys={surveys.length}
          completedThisWeek={weeklySurveys}
          completionRate={completionRate}
        />

        <SafetyTipCard />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingBottom: 120 },
  skeletonContainer: { padding: Spacing.lg },
  skeleton: { marginBottom: Spacing.md },
});
