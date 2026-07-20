import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { MapPin, Target, Clock, Info } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';

interface LocationInfoCardProps {
  address?: string;
  accuracy?: number | null;
  timestamp?: number | null;
  delay?: number;
}

export const LocationInfoCard: React.FC<LocationInfoCardProps> = ({ address, accuracy, timestamp, delay = 0 }) => {
  const { colors, isDark } = useTheme();

  return (
    <Animated.View 
      entering={FadeInDown.delay(delay).springify()}
      style={[styles.card, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm }]}
    >
      <View style={styles.header}>
        <MapPin size={20} color={colors.primary} style={{ marginRight: 8 }} />
        <Text style={[Typography.styles.h3, { color: colors.text }]}>Address Details</Text>
      </View>
      
      <Text style={[Typography.styles.body, { color: colors.text, marginBottom: Spacing.md, lineHeight: 22 }]}>
        {address || 'Unknown Address'}
      </Text>

      <View style={[styles.metaRow, { borderTopColor: colors.border }]}>
        <View style={styles.metaItem}>
          <Target size={16} color={colors.textSecondary} style={{ marginRight: 6 }} />
          <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>
            {accuracy ? `±${accuracy.toFixed(1)}m accuracy` : 'GPS'}
          </Text>
        </View>
        <View style={styles.metaItem}>
          <Clock size={16} color={colors.textSecondary} style={{ marginRight: 6 }} />
          <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>
            {timestamp ? new Date(timestamp).toLocaleTimeString() : 'Unknown Time'}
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
  metaRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingTop: Spacing.md,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: Spacing.lg,
  }
});
