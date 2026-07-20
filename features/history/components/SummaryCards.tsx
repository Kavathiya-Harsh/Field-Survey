import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';
import { Survey } from '@/features/survey/types';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - Spacing.lg * 2 - Spacing.sm) / 2;

interface SummaryCardsProps {
  surveys: Survey[];
}

interface MiniCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: number;
  color: string;
  delay: number;
}

function MiniCard({ icon, label, value, color, delay }: MiniCardProps) {
  const { colors, isDark } = useTheme();

  return (
    <Animated.View
      entering={FadeInDown.delay(delay).duration(400).springify()}
      style={[styles.card, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm }]}
    >
      <View style={[styles.iconDot, { backgroundColor: color + '15' }]}>
        <Ionicons name={icon} size={18} color={color} />
      </View>
      <Text style={[styles.value, { color: colors.text }]}>{value}</Text>
      <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>
    </Animated.View>
  );
}

export const SummaryCards = React.memo(function SummaryCards({ surveys }: SummaryCardsProps) {
  const { colors } = useTheme();

  const total = surveys.length;
  const completed = surveys.filter(s => s.status === 'completed').length;
  const pending = surveys.filter(s => s.status === 'pending').length;
  const highPriority = surveys.filter(s => s.priority === 'high').length;

  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        <MiniCard delay={150} icon="layers" label="Total" value={total} color={colors.primary} />
        <MiniCard delay={250} icon="checkmark-circle" label="Completed" value={completed} color={colors.success} />
        <MiniCard delay={350} icon="time" label="Pending" value={pending} color={colors.warning} />
        <MiniCard delay={450} icon="alert-circle" label="High Priority" value={highPriority} color={colors.error} />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: CARD_WIDTH,
    padding: Spacing.md,
    borderRadius: Radius.card,
    marginBottom: Spacing.sm,
  },
  iconDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  value: {
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
    marginTop: 2,
  },
});
