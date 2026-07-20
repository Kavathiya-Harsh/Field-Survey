import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing } from '@/theme';

interface HistoryHeaderProps {
  totalSurveys: number;
}

export const HistoryHeader = React.memo(function HistoryHeader({ totalSurveys }: HistoryHeaderProps) {
  const { colors } = useTheme();

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Animated.View entering={FadeInDown.duration(500).springify()} style={styles.container}>
      <View style={styles.titleRow}>
        <View>
          <Text style={[styles.title, { color: colors.text }]}>Survey History</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {totalSurveys} {totalSurveys === 1 ? 'Survey' : 'Surveys'} · Updated Today
          </Text>
        </View>
      </View>
      <Text style={[styles.date, { color: colors.textTertiary }]}>{currentDate}</Text>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    fontWeight: '500',
    marginTop: 4,
  },
  date: {
    fontSize: 13,
    fontWeight: '500',
    marginTop: Spacing.xs,
  },
});
