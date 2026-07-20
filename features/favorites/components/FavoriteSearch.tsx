import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius } from '@/theme';

interface FavoriteSearchProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

export const FavoriteSearch = ({ value, onChangeText, placeholder = "Search favorite surveys..." }: FavoriteSearchProps) => {
  const { colors, isDark } = useTheme();

  return (
    <View style={styles.container}>
      <View style={[
        styles.searchBox,
        { 
          backgroundColor: isDark ? colors.surface : '#F1F5F9',
          borderColor: isDark ? colors.border : '#E2E8F0',
        }
      ]}>
        <Ionicons name="search" size={20} color={colors.textTertiary} style={styles.icon} />
        <TextInput
          style={[styles.input, { color: colors.text }]}
          placeholder={placeholder}
          placeholderTextColor={colors.textTertiary}
          value={value}
          onChangeText={onChangeText}
        />
        {value.length > 0 && (
          <Ionicons 
            name="close-circle" 
            size={20} 
            color={colors.textTertiary} 
            style={styles.clearIcon} 
            onPress={() => onChangeText('')}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderRadius: Radius.full,
    borderWidth: 1,
    paddingHorizontal: Spacing.md,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
  clearIcon: {
    marginLeft: 8,
  },
});
