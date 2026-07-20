import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Radius } from '@/theme';

interface MiniMapPreviewProps {
  latitude: number;
  longitude: number;
  address?: string;
  height?: number;
}

export const MiniMapPreview: React.FC<MiniMapPreviewProps> = ({ address, height = 120 }) => {
  const { colors, isDark } = useTheme();
  
  return (
    <View style={[styles.container, { height, borderColor: colors.border, backgroundColor: colors.surface }]}>
      <View style={styles.fallbackContainer}>
        <Text style={[Typography.styles.body2, { color: colors.textSecondary }]}>
          Map preview not available on web
        </Text>
      </View>
      {address && (
        <View style={[styles.addressOverlay, { backgroundColor: isDark ? 'rgba(15,23,42,0.85)' : 'rgba(255,255,255,0.9)' }]}>
          <Text style={[Typography.styles.caption, { color: colors.text, fontWeight: '600' }]} numberOfLines={1}>
            {address}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: Radius.md,
    overflow: 'hidden',
    borderWidth: 1,
  },
  fallbackContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addressOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 6,
    paddingHorizontal: 10,
  }
});
