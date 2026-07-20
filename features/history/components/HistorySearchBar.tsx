import React, { useState, useRef } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius, Shadows } from '@/theme';

interface HistorySearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onClear: () => void;
}

export const HistorySearchBar = React.memo(function HistorySearchBar({ value, onChangeText, onClear }: HistorySearchBarProps) {
  const { colors, isDark } = useTheme();
  const inputRef = useRef<TextInput>(null);
  const [isFocused, setIsFocused] = useState(false);



  

  const handleFocus = () => {
    setIsFocused(true);

  };

  const handleBlur = () => {
    setIsFocused(false);

  };

  return (
    <View
     
      style={[
        styles.container,
        { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm },
        animatedContainerStyle,
      ]}
    >
      <Ionicons
        name="search"
        size={20}
        color={isFocused ? colors.primary : colors.textTertiary}
        style={styles.searchIcon}
      />
      <TextInput
        ref={inputRef}
        style={[styles.input, { color: colors.text }]}
        placeholder="Search by site, client, or ID..."
        placeholderTextColor={colors.textTertiary}
        value={value}
        onChangeText={onChangeText}
        onFocus={handleFocus}
        onBlur={handleBlur}
        returnKeyType="search"
        autoCorrect={false}
      />
      {value.length > 0 && (
        <TouchableOpacity onPress={onClear} style={styles.clearBtn} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <View style={[styles.clearCircle, { backgroundColor: colors.textTertiary + '30' }]}>
            <Ionicons name="close" size={14} color={colors.textSecondary} />
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: Spacing.lg,
    borderRadius: Radius.button,
    borderWidth: 1.5,
    height: 48,
    paddingHorizontal: Spacing.md,
  },
  searchIcon: {
    marginRight: Spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontWeight: '400',
    height: '100%',
  },
  clearBtn: {
    marginLeft: Spacing.sm,
  },
  clearCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
