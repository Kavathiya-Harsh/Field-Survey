import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing } from '@/theme';

interface HeroMapProps {
  latitude: number;
  longitude: number;
  title?: string;
  address?: string;
}

export const HeroMap: React.FC<HeroMapProps> = ({ latitude, longitude }) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <Text style={[Typography.styles.body2, { color: colors.textSecondary }]}>
        Interactive map not available on web platform.
      </Text>
      <Text style={[Typography.styles.caption, { color: colors.textTertiary, marginTop: Spacing.sm }]}>
        Coordinates: {latitude.toFixed(5)}, {longitude.toFixed(5)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 300,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
});
