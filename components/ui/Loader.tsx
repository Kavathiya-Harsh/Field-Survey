import React from 'react';
import { ActivityIndicator, View, StyleSheet, ActivityIndicatorProps, StyleProp, ViewStyle } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { Spacing } from '@/theme';

export interface LoaderProps extends ActivityIndicatorProps {
  fullScreen?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
}

export function Loader({ fullScreen = false, containerStyle, size = 'large', color, ...props }: LoaderProps) {
  const { colors } = useTheme();

  if (fullScreen) {
    return (
      <View style={[styles.fullScreen, { backgroundColor: colors.background }, containerStyle]}>
        <ActivityIndicator size={size} color={color || colors.primary} {...props} />
      </View>
    );
  }

  return (
    <View style={[styles.container, containerStyle]}>
      <ActivityIndicator size={size} color={color || colors.primary} {...props} />
    </View>
  );
}

const styles = StyleSheet.create({
  fullScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    padding: Spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
