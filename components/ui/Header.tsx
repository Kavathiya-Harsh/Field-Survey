import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Shadows } from '@/theme';

export interface HeaderProps {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  leftElement?: React.ReactNode;
  rightElement?: React.ReactNode;
  elevated?: boolean;
}

export function Header({ title, showBack = false, onBack, leftElement, rightElement, elevated = false }: HeaderProps) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          paddingTop: insets.top,
          borderBottomWidth: elevated ? 0 : 1,
          borderBottomColor: colors.border,
        },
        elevated ? Shadows.sm : null,
      ]}
    >
      <View style={styles.content}>
        {leftElement ? (
          <View style={styles.backButton}>{leftElement}</View>
        ) : showBack ? (
          <TouchableOpacity onPress={onBack} style={styles.backButton} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
        ) : (
          <View style={styles.backButtonPlaceholder} />
        )}

        <Text style={[Typography.styles.h3, { color: colors.text, flex: 1, textAlign: 'center' }]} numberOfLines={1}>
          {title}
        </Text>

        <View style={styles.rightElementContainer}>
          {rightElement}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    zIndex: 100,
  },
  content: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  backButtonPlaceholder: {
    width: 40,
  },
  rightElementContainer: {
    width: 40,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
});
