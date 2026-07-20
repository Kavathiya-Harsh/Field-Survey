import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius, Shadows } from '@/theme';

const { width } = Dimensions.get('window');
const CARD_W = (width - Spacing.lg * 2 - Spacing.sm) / 2;

interface PerformanceAnalyticsProps {
  totalSurveys: number;
  completedSurveys: number;
  completionRate: number;
  weeklySurveys: number;
}

function MiniStat({ icon, label, value, trend, color, delay }: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  trend?: string;
  color: string;
  delay: number;
}) {
  const { colors, isDark } = useTheme();

  return (
    <Animated.View entering={FadeInDown.delay(delay).duration(400).springify()} style={[styles.miniCard, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm }]}>
      <View style={styles.miniTop}>
        <View style={[styles.miniIcon, { backgroundColor: color + '12' }]}>
          <Ionicons name={icon} size={16} color={color} />
        </View>
        {trend && (
          <View style={[styles.trendPill, { backgroundColor: '#16A34A15' }]}>
            <Text style={styles.trendText}>{trend}</Text>
          </View>
        )}
      </View>
      <Text style={[styles.miniValue, { color: colors.text }]}>{value}</Text>
      <Text style={[styles.miniLabel, { color: colors.textTertiary }]}>{label}</Text>
    </Animated.View>
  );
}

export const PerformanceAnalytics = React.memo(function PerformanceAnalytics({ totalSurveys, completedSurveys, completionRate, weeklySurveys }: PerformanceAnalyticsProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Performance</Text>
      <View style={styles.grid}>
        <MiniStat delay={400} icon="layers" label="Total Surveys" value={String(totalSurveys)} color={colors.primary} />
        <MiniStat delay={500} icon="checkmark-circle" label="Completed" value={String(completedSurveys)} trend="+5" color={colors.success} />
        <MiniStat delay={600} icon="analytics" label="Completion" value={`${completionRate}%`} trend="+12%" color="#8B5CF6" />
        <MiniStat delay={700} icon="calendar" label="This Week" value={String(weeklySurveys)} color={colors.warning} />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.lg },
  sectionTitle: { fontSize: 13, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: Spacing.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  miniCard: { width: CARD_W, padding: Spacing.md, borderRadius: Radius.card, marginBottom: Spacing.sm },
  miniTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.sm },
  miniIcon: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  trendPill: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: Radius.full },
  trendText: { fontSize: 10, fontWeight: '700', color: '#16A34A' },
  miniValue: { fontSize: 24, fontWeight: '700', letterSpacing: -0.3 },
  miniLabel: { fontSize: 12, fontWeight: '500', marginTop: 2 },
});
