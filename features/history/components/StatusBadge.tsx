import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Radius, Spacing } from '@/theme';

interface StatusBadgeProps {
  status: 'pending' | 'completed';
}

const STATUS_CONFIG = {
  completed: { label: 'Completed', icon: 'checkmark-circle' as const, colorKey: 'success' as const },
  pending: { label: 'Pending', icon: 'time' as const, colorKey: 'warning' as const },
};

export const StatusBadge = React.memo(function StatusBadge({ status }: StatusBadgeProps) {
  const { colors } = useTheme();
  const config = STATUS_CONFIG[status];
  const color = colors[config.colorKey];

  return (
    <View style={[styles.badge, { backgroundColor: color + '15' }]}>
      <Ionicons name={config.icon} size={12} color={color} style={styles.icon} />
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
  },
  icon: {
    marginRight: 4,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
