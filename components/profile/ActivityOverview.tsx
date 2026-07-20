import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { FadeInDown, useSharedValue, useAnimatedStyle, withTiming, Easing, withDelay } from 'react-native-reanimated';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';
import { Ionicons } from '@expo/vector-icons';

const WEEKLY_DATA = [
  { day: 'M', value: 0.4 },
  { day: 'T', value: 0.7 },
  { day: 'W', value: 0.9 },
  { day: 'T', value: 0.5 },
  { day: 'F', value: 0.8 },
  { day: 'S', value: 0.3 },
  { day: 'S', value: 0.6 },
];

function Bar({ value, label, index }: { value: number, label: string, index: number }) {
  const { colors } = useTheme();
  const heightAnim = useSharedValue(0);

  useEffect(() => {
    heightAnim.value = withDelay(
      500 + index * 100, 
      withTiming(value * 100, { duration: 800, easing: Easing.out(Easing.exp) })
    );
  }, [value, index]);

  const animatedStyle = useAnimatedStyle(() => ({
    height: `${heightAnim.value}%`,
  }));

  return (
    <View style={styles.barColumn}>
      <View style={[styles.barTrack, { backgroundColor: colors.border }]}>
        <Animated.View style={[styles.barFill, { backgroundColor: colors.primary }, animatedStyle]} />
      </View>
      <Text style={[Typography.styles.small, { color: colors.textSecondary, marginTop: Spacing.xs, fontSize: 10 }]}>{label}</Text>
    </View>
  );
}

export function ActivityOverview() {
  const { colors, isDark } = useTheme();

  return (
    <Animated.View entering={FadeInDown.delay(300).duration(500)} style={styles.container}>
      <Text style={[Typography.styles.h2, { color: colors.text, marginBottom: Spacing.md }]}>Activity Overview</Text>
      
      <View style={[styles.card, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.md }]}>
        <View style={styles.header}>
          <View>
            <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>This Week</Text>
            <Text style={[Typography.styles.h1, { color: colors.text, marginTop: 2 }]}>42 Surveys</Text>
          </View>
          <View style={[styles.trendPill, { backgroundColor: colors.success + '15' }]}>
            <Ionicons name="trending-up" size={14} color={colors.success} />
            <Text style={[Typography.styles.caption, { color: colors.success, marginLeft: 4, fontWeight: '700' }]}>+15%</Text>
          </View>
        </View>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <View style={styles.chartContainer}>
          {WEEKLY_DATA.map((data, index) => (
            <Bar key={index} index={index} value={data.value} label={data.day} />
          ))}
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  card: {
    padding: Spacing.xl,
    borderRadius: Radius.card,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  trendPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  divider: {
    height: 1,
    width: '100%',
    marginVertical: Spacing.lg,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 120,
    paddingTop: Spacing.sm,
  },
  barColumn: {
    alignItems: 'center',
    width: 24,
  },
  barTrack: {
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
});
