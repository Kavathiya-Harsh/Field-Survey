import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius } from '@/theme';

interface FilterChipProps {
  label: string;
  isActive: boolean;
  onPress: () => void;
}

const FilterChip = ({ label, isActive, onPress }: FilterChipProps) => {
  const { colors, isDark } = useTheme();

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.chip,
        {
          backgroundColor: isActive ? colors.primary : (isDark ? colors.surface : '#F8FAFC'),
          borderColor: isActive ? colors.primary : (isDark ? colors.border : '#E2E8F0'),
        }
      ]}
    >
      <Text style={[
        styles.chipText,
        { color: isActive ? '#ffffff' : colors.textSecondary }
      ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

interface FavoriteFilterChipsProps {
  filters: string[];
  activeFilter: string;
  onSelectFilter: (filter: string) => void;
}

export const FavoriteFilterChips = ({ filters, activeFilter, onSelectFilter }: FavoriteFilterChipsProps) => {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {filters.map((filter) => (
          <FilterChip
            key={filter}
            label={filter}
            isActive={activeFilter === filter}
            onPress={() => onSelectFilter(filter)}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.lg,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: Radius.full,
    borderWidth: 1,
    marginRight: 8,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
