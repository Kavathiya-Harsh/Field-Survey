import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius, Shadows } from '@/theme';

interface Stat {
  label: string;
  value: number;
  color: string;
}

interface FavoriteStatsProps {
  stats: {
    total: number;
    completed: number;
    pending: number;
    highPriority: number;
    recentlyAdded: number;
  };
}

export const FavoriteStats = ({ stats }: FavoriteStatsProps) => {
  const { colors, isDark } = useTheme();

  const data: Stat[] = [
    { label: 'Completed', value: stats.completed, color: '#10B981' },
    { label: 'Pending', value: stats.pending, color: '#F59E0B' },
    { label: 'High Priority', value: stats.highPriority, color: '#EF4444' },
    { label: 'Recently Added', value: stats.recentlyAdded, color: '#3B82F6' },
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {data.map((item, index) => (
          <Animated.View
            key={item.label}
            entering={FadeInRight.delay(index * 100).duration(400).springify()}
            style={[
              styles.card,
              {
                backgroundColor: isDark ? colors.surface : '#ffffff',
                borderColor: isDark ? colors.border : '#E2E8F0',
                ...Shadows.sm,
              }
            ]}
          >
            <Text style={[styles.value, { color: item.color }]}>{item.value}</Text>
            <Text style={[styles.label, { color: colors.textSecondary }]}>{item.label}</Text>
          </Animated.View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.lg,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  card: {
    width: 120,
    padding: Spacing.md,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: Spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  value: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
});
