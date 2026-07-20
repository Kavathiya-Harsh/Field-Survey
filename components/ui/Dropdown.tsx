import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius } from '@/theme';
import { BottomSheet } from './BottomSheet';
import { TextField } from './TextField';

export interface DropdownOption {
  label: string;
  value: string;
}

export interface DropdownProps {
  label?: string;
  value: string;
  options: DropdownOption[] | string[];
  onSelect: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  error?: string;
  leftIcon?: React.ReactNode;
}

export function Dropdown({
  label,
  value,
  options,
  onSelect,
  placeholder = 'Select an option',
  searchPlaceholder = 'Search...',
  error,
  leftIcon,
}: DropdownProps) {
  const { colors } = useTheme();
  const [isVisible, setIsVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const formattedOptions = useMemo(() => {
    return options.map((opt) => (typeof opt === 'string' ? { label: opt, value: opt } : opt));
  }, [options]);

  const selectedOption = useMemo(() => {
    return formattedOptions.find((opt) => opt.value === value) || null;
  }, [formattedOptions, value]);

  const filteredOptions = useMemo(() => {
    if (!searchQuery.trim()) return formattedOptions;
    return formattedOptions.filter((opt) => opt.label.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [formattedOptions, searchQuery]);

  const handleSelect = (val: string) => {
    onSelect(val);
    setIsVisible(false);
    setSearchQuery('');
  };

  const getBorderColor = () => {
    if (error) return colors.error;
    return colors.border;
  };

  return (
    <View style={styles.container}>
      {label && (
        <Text style={[Typography.styles.label, { color: colors.textSecondary, marginBottom: Spacing.xs }]}>
          {label}
        </Text>
      )}

      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => setIsVisible(true)}
        style={[
          styles.triggerContainer,
          {
            backgroundColor: colors.surface,
            borderColor: getBorderColor(),
          },
        ]}
      >
        {leftIcon && <View style={styles.leftIconContainer}>{leftIcon}</View>}
        <Text
          style={[
            Typography.styles.body,
            styles.valueText,
            { color: selectedOption ? colors.text : colors.textTertiary },
          ]}
          numberOfLines={1}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </Text>
        <Ionicons name="chevron-down" size={20} color={colors.textSecondary} />
      </TouchableOpacity>

      {error && (
        <Text style={[Typography.styles.caption, { color: colors.error, marginTop: Spacing.xs }]}>
          {error}
        </Text>
      )}

      <BottomSheet
        visible={isVisible}
        onClose={() => {
          setIsVisible(false);
          setSearchQuery('');
        }}
        title={label || 'Select'}
        height={500}
      >
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
          <TextField
            placeholder={searchPlaceholder}
            value={searchQuery}
            onChangeText={setSearchQuery}
            leftIcon={<Ionicons name="search" size={18} color={colors.textTertiary} />}
            containerStyle={styles.searchContainer}
          />
          
          <FlatList
            data={filteredOptions}
            keyExtractor={(item, index) => `${item.value}-${index}`}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => {
              const isSelected = item.value === value;
              return (
                <TouchableOpacity
                  style={[
                    styles.optionRow,
                    {
                      backgroundColor: isSelected ? colors.primary + '15' : colors.surface,
                      borderColor: colors.border,
                    },
                  ]}
                  onPress={() => handleSelect(item.value)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      Typography.styles.body,
                      { color: isSelected ? colors.primary : colors.text, flex: 1, fontWeight: isSelected ? '600' : '400' },
                    ]}
                  >
                    {item.label}
                  </Text>
                  {isSelected && <Ionicons name="checkmark-circle" size={20} color={colors.primary} />}
                </TouchableOpacity>
              );
            }}
            ListEmptyComponent={() => (
              <View style={styles.emptyContainer}>
                <Text style={[Typography.styles.body, { color: colors.textSecondary }]}>No results found.</Text>
              </View>
            )}
          />
        </KeyboardAvoidingView>
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: Spacing.md,
  },
  triggerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radius.input,
    height: 52,
    borderWidth: 1.5,
    paddingHorizontal: Spacing.lg,
  },
  leftIconContainer: {
    marginRight: Spacing.sm,
  },
  valueText: {
    flex: 1,
  },
  searchContainer: {
    marginBottom: Spacing.md,
  },
  listContent: {
    paddingBottom: Spacing.xxxl,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: Radius.md,
    marginBottom: Spacing.xs,
    borderWidth: 1,
  },
  emptyContainer: {
    padding: Spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
