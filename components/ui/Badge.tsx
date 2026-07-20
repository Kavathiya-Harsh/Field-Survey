import React from 'react';
import { View, Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Radius, Spacing } from '@/theme';

export interface BadgeProps {
  label: string | number;
  status?: 'success' | 'warning' | 'error' | 'info' | 'neutral';
  style?: StyleProp<ViewStyle>;
}

export function Badge({ label, status = 'info', style }: BadgeProps) {
  const { colors } = useTheme();

  const getBackgroundColor = () => {
    switch (status) {
      case 'success': return colors.success;
      case 'warning': return colors.warning;
      case 'error': return colors.error;
      case 'info': return colors.primary;
      case 'neutral': return colors.textDisabled;
      default: return colors.primary;
    }
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: getBackgroundColor() },
        style,
      ]}
    >
      <Text style={[Typography.styles.caption, styles.text]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#ffffff',
    fontWeight: '600',
  },
});
