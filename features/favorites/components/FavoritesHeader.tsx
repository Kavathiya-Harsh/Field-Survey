import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Typography } from '@/theme';

interface FavoritesHeaderProps {
  totalCount: number;
  onRefresh?: () => void;
}

export const FavoritesHeader = ({ totalCount, onRefresh }: FavoritesHeaderProps) => {
  const { colors } = useTheme();

  return (
    <Animated.View entering={FadeInDown.duration(400).springify().damping(16)} style={styles.container}>
      <View style={styles.textContainer}>
        <View style={styles.titleRow}>
          <Text style={[Typography.styles.hero, { color: colors.text, marginBottom: 8 }]}>
            ⭐ Favorite Surveys
          </Text>
        </View>
        <Text style={[Typography.styles.body, { color: colors.textSecondary }]}>
          {totalCount} Saved {totalCount === 1 ? 'Survey' : 'Surveys'} • Updated Today
        </Text>
      </View>
      <View style={styles.actionsContainer}>
        {onRefresh && (
          <TouchableOpacity onPress={onRefresh} style={[styles.actionButton, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Ionicons name="refresh" size={20} color={colors.text} />
          </TouchableOpacity>
        )}
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  textContainer: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
});
