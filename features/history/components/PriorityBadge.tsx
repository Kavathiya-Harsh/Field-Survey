import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { Radius, Spacing } from '@/theme';
import { Priority } from '@/features/survey/types';

interface PriorityBadgeProps {
  priority: Priority;
}

const PRIORITY_CONFIG: Record<Priority, { label: string }> = {
  high: { label: 'High' },
  medium: { label: 'Med' },
  low: { label: 'Low' },
};

export const PriorityBadge = React.memo(function PriorityBadge({ priority }: PriorityBadgeProps) {
  const { colors } = useTheme();

  const color = priority === 'high' ? colors.error
    : priority === 'medium' ? colors.warning
    : colors.primary;

  const config = PRIORITY_CONFIG[priority];

  return (
    <View style={[styles.badge, { borderColor: color + '40' }]}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={[styles.label, { color }]}>{config.label}</Text>
    </View>
  );
});

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radius.full,
    borderWidth: 1,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 5,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
