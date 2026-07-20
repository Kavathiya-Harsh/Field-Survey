import React, { useCallback } from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius } from '@/theme';

export type FilterValue = 'all' | 'completed' | 'pending' | 'high' | 'medium' | 'low';

interface FilterChipsProps {
  activeFilter: FilterValue;
  onFilterChange: (filter: FilterValue) => void;
}

interface ChipData {
  label: string;
  value: FilterValue;
  icon: keyof typeof Ionicons.glyphMap;
}

const CHIPS: ChipData[] = [
  { label: 'All', value: 'all', icon: 'layers-outline' },
  { label: 'Completed', value: 'completed', icon: 'checkmark-circle-outline' },
  { label: 'Pending', value: 'pending', icon: 'time-outline' },
  { label: 'High', value: 'high', icon: 'alert-circle-outline' },
  { label: 'Medium', value: 'medium', icon: 'warning-outline' },
  { label: 'Low', value: 'low', icon: 'information-circle-outline' },
];

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

function Chip({ chip, isActive, onPress }: { chip: ChipData; isActive: boolean; onPress: () => void }) {
  const { colors } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = useCallback(() => {
    scale.value = withSpring(0.93, { damping: 15, stiffness: 300 });
  }, []);

  const handlePressOut = useCallback(() => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  }, []);

  return (
    <AnimatedTouchable
      activeOpacity={0.8}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.chip,
        {
          backgroundColor: isActive ? colors.primary : 'transparent',
          borderColor: isActive ? colors.primary : colors.border,
        },
        animatedStyle,
      ]}
    >
      <Ionicons
        name={chip.icon}
        size={14}
        color={isActive ? '#ffffff' : colors.textSecondary}
        style={styles.chipIcon}
      />
      <Text style={[styles.chipLabel, { color: isActive ? '#ffffff' : colors.textSecondary }]}>
        {chip.label}
      </Text>
    </AnimatedTouchable>
  );
}

export const FilterChips = React.memo(function FilterChips({ activeFilter, onFilterChange }: FilterChipsProps) {
  return (
    <Animated.View entering={FadeInDown.delay(200).duration(400).springify()}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {CHIPS.map((chip) => (
          <Chip
            key={chip.value}
            chip={chip}
            isActive={activeFilter === chip.value}
            onPress={() => onFilterChange(chip.value)}
          />
        ))}
      </ScrollView>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
    borderWidth: 1,
  },
  chipIcon: {
    marginRight: 6,
  },
  chipLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
});
