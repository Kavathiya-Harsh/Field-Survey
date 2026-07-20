import React, { memo } from 'react';
import { View, StyleSheet, ViewProps, StyleProp, ViewStyle, TouchableOpacity } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { Radius, Shadows, Spacing } from '@/theme';
import Animated, { FadeInUp } from 'react-native-reanimated';

export interface CardProps extends ViewProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  elevated?: boolean;
  animated?: boolean;
  index?: number;
}

export const Card = memo(function Card({ children, onPress, style, elevated = true, animated = true, index = 0, ...props }: CardProps) {
  const { colors } = useTheme();

  const containerStyle = [
    styles.container,
    {
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: elevated ? 0 : 1,
    },
    elevated ? Shadows.md : null,
    style,
  ];

  const enteringAnimation = animated ? FadeInUp.delay(index * 50).springify().damping(14) : undefined;

  const content = onPress ? (
    <TouchableOpacity 
      accessible={true}
      accessibilityRole="button"
      activeOpacity={0.8} 
      onPress={onPress} 
      style={containerStyle} 
      {...(props as any)}
    >
      {children}
    </TouchableOpacity>
  ) : (
    <View accessible={true} style={containerStyle} {...props}>
      {children}
    </View>
  );

  if (animated) {
    return (
      <Animated.View entering={enteringAnimation}>
        {content}
      </Animated.View>
    );
  }

  return content;
});

const styles = StyleSheet.create({
  container: {
    borderRadius: Radius.card,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
});
