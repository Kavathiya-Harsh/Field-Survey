import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius, Shadows } from '@/theme';

interface OverviewCardProps {
  todayCompleted: number;
  todayTarget: number;
  pending: number;
  highPriority: number;
}

export const OverviewCard = React.memo(function OverviewCard({ todayCompleted, todayTarget, pending, highPriority }: OverviewCardProps) {
  const { colors, isDark } = useTheme();
  const percent = todayTarget > 0 ? Math.min(Math.round((todayCompleted / todayTarget) * 100), 100) : 0;
  const remaining = Math.max(todayTarget - todayCompleted, 0);

  return (
    <Animated.View entering={FadeInDown.delay(100).duration(400).springify()} style={[styles.card, { backgroundColor: isDark ? colors.surface : '#ffffff', borderColor: isDark ? colors.border : '#F1F5F9', ...Shadows.sm }]}>
      {/* Progress Section */}
      <View style={styles.progressRow}>
        <View style={styles.progressInfo}>
          <Text style={[styles.progressLabel, { color: colors.textSecondary }]}>Today's Progress</Text>
          <View style={styles.progressNumbers}>
            <Text style={[styles.progressBig, { color: colors.text }]}>{todayCompleted}</Text>
            <Text style={[styles.progressSmall, { color: colors.textTertiary }]}> / {todayTarget} Surveys</Text>
          </View>
          <Text style={[styles.motivational, { color: colors.success }]}>
            {remaining === 0 ? '🎉 Target reached!' : `${remaining} remaining — keep going!`}
          </Text>
        </View>

        {/* Circular Progress */}
        <View style={[styles.ring, { borderColor: isDark ? colors.border : '#E2E8F0' }]}>
          <View style={[styles.ringFill, { borderColor: colors.primary, borderTopColor: 'transparent', transform: [{ rotate: `${45 + (percent / 100) * 360}deg` }] }]} />
          <Text style={[styles.percentText, { color: colors.primary }]}>{percent}%</Text>
        </View>
      </View>

      {/* Mini Stats Row */}
      <View style={[styles.statsRow, { borderTopColor: isDark ? colors.border : '#F1F5F9' }]}>
        <View style={styles.stat}>
          <Ionicons name="time-outline" size={14} color={colors.warning} />
          <Text style={[styles.statValue, { color: colors.text }]}>{pending}</Text>
          <Text style={[styles.statLabel, { color: colors.textTertiary }]}>Pending</Text>
        </View>
        <View style={[styles.statDivider, { backgroundColor: isDark ? colors.border : '#F1F5F9' }]} />
        <View style={styles.stat}>
          <Ionicons name="alert-circle-outline" size={14} color={colors.error} />
          <Text style={[styles.statValue, { color: colors.text }]}>{highPriority}</Text>
          <Text style={[styles.statLabel, { color: colors.textTertiary }]}>High Priority</Text>
        </View>
      </View>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  card: {
    marginHorizontal: Spacing.lg,
    borderRadius: Radius.card,
    borderWidth: 1,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressInfo: { flex: 1 },
  progressLabel: { fontSize: 13, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 },
  progressNumbers: { flexDirection: 'row', alignItems: 'baseline', marginTop: Spacing.xs },
  progressBig: { fontSize: 32, fontWeight: '700', letterSpacing: -0.5 },
  progressSmall: { fontSize: 15, fontWeight: '500' },
  motivational: { fontSize: 13, fontWeight: '500', marginTop: Spacing.xs },
  ring: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringFill: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 34,
    borderWidth: 5,
  },
  percentText: { fontSize: 16, fontWeight: '700' },
  statsRow: {
    flexDirection: 'row',
    marginTop: Spacing.lg,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
  },
  stat: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 6 },
  statValue: { fontSize: 16, fontWeight: '700' },
  statLabel: { fontSize: 12, fontWeight: '500' },
  statDivider: { width: 1, height: 20, marginHorizontal: Spacing.md },
});
