import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { BarChart3, TrendingUp, Activity } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';
import { ProfileStats } from '../types';

interface SurveyAnalyticsProps {
  stats: ProfileStats;
}

export const SurveyAnalytics: React.FC<SurveyAnalyticsProps> = ({ stats }) => {
  const { colors, isDark } = useTheme();

  // Mock data for chart visualization
  const maxBarHeight = 100;
  const weeklyData = [
    { day: 'M', value: 4 },
    { day: 'T', value: 7 },
    { day: 'W', value: 3 },
    { day: 'T', value: 8 },
    { day: 'F', value: 5 },
    { day: 'S', value: 2 },
    { day: 'S', value: 0 },
  ];
  const maxWeekly = Math.max(...weeklyData.map(d => d.value), 1);

  return (
    <View style={styles.container}>
      <Text style={[Typography.styles.h3, { color: colors.text, marginHorizontal: Spacing.lg, marginBottom: Spacing.md }]}>
        Survey Analytics
      </Text>

      <Animated.View 
        entering={FadeInDown.delay(700).springify()}
        style={[styles.card, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm }]}
      >
        <View style={styles.header}>
          <View>
            <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>Productivity Score</Text>
            <View style={styles.scoreRow}>
              <Text style={[Typography.styles.h1, { color: colors.text }]}>{stats.productivityScore}</Text>
              <Text style={[Typography.styles.caption, { color: colors.success, marginLeft: 8 }]}>+12% this week</Text>
            </View>
          </View>
          <View style={[styles.iconBadge, { backgroundColor: colors.primary + '15' }]}>
            <TrendingUp size={24} color={colors.primary} />
          </View>
        </View>

        <View style={styles.chartContainer}>
          <Text style={[Typography.styles.caption, { color: colors.textSecondary, marginBottom: Spacing.md }]}>
            Weekly Completion
          </Text>
          
          <View style={styles.barChart}>
            {weeklyData.map((data, index) => {
              const heightPercentage = (data.value / maxWeekly) * 100;
              return (
                <View key={index} style={styles.barWrapper}>
                  <View style={[styles.barBackground, { backgroundColor: colors.border }]}>
                    <View 
                      style={[
                        styles.barFill, 
                        { height: `${heightPercentage}%`, backgroundColor: data.day === 'T' ? colors.primary : colors.textSecondary }
                      ]} 
                    />
                  </View>
                  <Text style={[Typography.styles.caption, { color: colors.textSecondary, marginTop: Spacing.xs }]}>{data.day}</Text>
                </View>
              );
            })}
          </View>
        </View>

        <View style={[styles.summaryRow, { borderTopColor: colors.border }]}>
          <View style={styles.summaryItem}>
            <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>Avg Time</Text>
            <Text style={[Typography.styles.body, { color: colors.text, fontWeight: '600' }]}>{stats.avgCompletionTime}</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>Completion Rate</Text>
            <Text style={[Typography.styles.body, { color: colors.text, fontWeight: '600' }]}>
              {stats.completedSurveys > 0 ? Math.round((stats.completedSurveys / (stats.completedSurveys + stats.pendingSurveys)) * 100) : 0}%
            </Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>Active Streak</Text>
            <Text style={[Typography.styles.body, { color: colors.accent, fontWeight: '600' }]}>{stats.streakDays} Days</Text>
          </View>
        </View>

      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: Spacing.xl,
  },
  card: {
    marginHorizontal: Spacing.lg,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.lg,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  iconBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chartContainer: {
    marginBottom: Spacing.lg,
  },
  barChart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 120,
  },
  barWrapper: {
    alignItems: 'center',
    flex: 1,
  },
  barBackground: {
    width: 12,
    height: 100,
    borderRadius: 6,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    borderRadius: 6,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    paddingTop: Spacing.md,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryDivider: {
    width: 1,
    backgroundColor: 'rgba(0,0,0,0.1)',
    marginHorizontal: Spacing.xs,
  }
});
