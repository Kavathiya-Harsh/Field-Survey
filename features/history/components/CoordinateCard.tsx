import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Compass, Copy } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';

interface CoordinateCardProps {
  latitude: number;
  longitude: number;
  onCopy: (text: string) => void;
  delay?: number;
}

export const CoordinateCard: React.FC<CoordinateCardProps> = ({ latitude, longitude, onCopy, delay = 0 }) => {
  const { colors, isDark } = useTheme();

  const handleCopy = () => {
    onCopy(`${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);
  };

  return (
    <Animated.View 
      entering={FadeInDown.delay(delay).springify()}
      style={[styles.card, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm }]}
    >
      <View style={styles.header}>
        <Compass size={20} color={colors.primary} style={{ marginRight: 8 }} />
        <Text style={[Typography.styles.h3, { color: colors.text, flex: 1 }]}>Coordinates</Text>
        <TouchableOpacity onPress={handleCopy} style={[styles.copyBtn, { backgroundColor: colors.background }]}>
          <Copy size={16} color={colors.textSecondary} />
          <Text style={[Typography.styles.caption, { color: colors.textSecondary, marginLeft: 4, fontWeight: '600' }]}>Copy</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.grid}>
        <View style={styles.col}>
          <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>Latitude</Text>
          <Text style={[Typography.styles.body, { color: colors.text, fontFamily: 'monospace', marginTop: 4 }]}>
            {latitude.toFixed(6)}°
          </Text>
        </View>
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        <View style={styles.col}>
          <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>Longitude</Text>
          <Text style={[Typography.styles.body, { color: colors.text, fontFamily: 'monospace', marginTop: 4 }]}>
            {longitude.toFixed(6)}°
          </Text>
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: Spacing.lg,
    padding: Spacing.lg,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  copyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  grid: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  col: {
    flex: 1,
  },
  divider: {
    width: 1,
    height: '100%',
    marginHorizontal: Spacing.md,
  }
});
