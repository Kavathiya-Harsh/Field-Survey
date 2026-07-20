import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - Spacing.lg * 2 - Spacing.md) / 2;

interface StatCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  value: string;
  trend: string;
  trendUp?: boolean;
  color: string;
  delay: number;
}

function StatCard({ icon, title, value, trend, trendUp = true, color, delay }: StatCardProps) {
  const { colors, isDark } = useTheme();
  
  return (
    <Animated.View entering={FadeInDown.delay(delay).duration(400).springify()} style={[styles.card, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm }]}>
      <View style={styles.cardHeader}>
        <View style={[styles.iconWrapper, { backgroundColor: color + '15' }]}>
          <Ionicons name={icon} size={18} color={color} />
        </View>
        <View style={[styles.trendPill, { backgroundColor: trendUp ? colors.success + '15' : colors.warning + '15' }]}>
          <Ionicons name={trendUp ? 'trending-up' : 'trending-down'} size={12} color={trendUp ? colors.success : colors.warning} />
          <Text style={[Typography.styles.caption, { color: trendUp ? colors.success : colors.warning, marginLeft: 2, fontSize: 10, fontWeight: '700' }]}>{trend}</Text>
        </View>
      </View>
      <Text style={[Typography.styles.display, { color: colors.text, marginVertical: Spacing.xs, fontSize: 28 }]}>{value}</Text>
      <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>{title}</Text>
    </Animated.View>
  );
}

export function ProfileStats() {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[Typography.styles.h2, { color: colors.text, marginBottom: Spacing.md }]}>Statistics</Text>
      <View style={styles.grid}>
        <StatCard delay={300} icon="checkmark-circle" title="Completed" value="142" trend="+12%" color={colors.primary} />
        <StatCard delay={400} icon="time" title="Pending" value="18" trend="-2%" trendUp={false} color={colors.secondary} />
        <StatCard delay={500} icon="alert-circle" title="High Priority" value="5" trend="+1%" color={colors.primary} />
        <StatCard delay={600} icon="calendar" title="Today" value="12" trend="+4%" color={colors.secondary} />
        <StatCard delay={700} icon="star" title="Success Rate" value="98%" trend="+0.5%" color={colors.primary} />
        <StatCard delay={800} icon="speedometer" title="Avg Time" value="14m" trend="-1m" trendUp={false} color={colors.secondary} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: CARD_WIDTH,
    borderRadius: Radius.card,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  iconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trendPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radius.full,
  },
});
