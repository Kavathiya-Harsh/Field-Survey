import React, { memo } from 'react';
import * as Haptics from 'expo-haptics';
import {
  StyleSheet,
  Text,
  ActivityIndicator,
  Pressable,
  PressableProps,
  ViewStyle,
  TextStyle,
  StyleProp,
  View,
} from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Typography, Radius, Shadows } from '@/theme';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

export interface ButtonProps extends PressableProps {
  title?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'small' | 'medium' | 'large';
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  fullWidth?: boolean;
}

export const Button = memo(function Button({
  title,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  style,
  textStyle,
  onPressIn,
  onPressOut,
  ...props
}: ButtonProps) {
  const { colors } = useTheme();

  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = (e: any) => {
    if (variant === 'danger') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } else {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    scale.value = withSpring(0.96, { damping: 15, stiffness: 300 });
    if (onPressIn) onPressIn(e);
  };

  const handlePressOut = (e: any) => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
    if (onPressOut) onPressOut(e);
  };

  const getBackgroundColor = () => {
    if (disabled) return colors.textDisabled;
    switch (variant) {
      case 'primary': return colors.primary;
      case 'secondary': return colors.secondary;
      case 'outline': return 'transparent';
      case 'ghost': return 'transparent';
      case 'danger': return colors.error;
      default: return colors.primary;
    }
  };

  const getTextColor = () => {
    if (disabled && variant !== 'outline' && variant !== 'ghost') return colors.textTertiary;
    if (disabled && (variant === 'outline' || variant === 'ghost')) return colors.textDisabled;
    switch (variant) {
      case 'primary':
      case 'secondary':
      case 'danger':
        return '#fff';
      case 'outline':
      case 'ghost':
        return colors.primary;
      default:
        return '#fff';
    }
  };

  const getHeight = () => {
    switch (size) {
      case 'sm':
      case 'small': return 36;
      case 'md':
      case 'medium': return 48;
      case 'lg':
      case 'large': return 56;
      default: return 48;
    }
  };

  const isSmall = size === 'sm' || size === 'small';
  const isLarge = size === 'lg' || size === 'large';

  return (
    <Animated.View style={[fullWidth ? { width: '100%' } : { alignSelf: 'flex-start' }, animatedStyle]}>
      <Pressable
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel={props.accessibilityLabel || title}
        accessibilityState={{ disabled: disabled || loading, busy: loading, ...props.accessibilityState }}
        disabled={disabled || loading}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[
          styles.container,
          {
            backgroundColor: getBackgroundColor(),
            borderColor: variant === 'outline' ? colors.primary : 'transparent',
            borderWidth: variant === 'outline' ? 1.5 : 0,
            height: getHeight(),
          },
          variant === 'primary' && !disabled ? Shadows.sm : null,
          style,
        ]}
        {...props}
      >
        {loading ? (
          <ActivityIndicator color={getTextColor()} />
        ) : (
          <View style={styles.content}>
            {leftIcon && <View style={styles.iconContainer}>{leftIcon}</View>}
            <Text
              style={[
                Typography.styles.button,
                {
                  color: getTextColor(),
                  fontSize: isSmall ? Typography.styles.small.fontSize : isLarge ? Typography.styles.section.fontSize : Typography.styles.button.fontSize,
                },
                textStyle,
              ]}
            >
              {title}
            </Text>
            {rightIcon && <View style={styles.iconContainer}>{rightIcon}</View>}
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.button,
    paddingHorizontal: Spacing.lg,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginHorizontal: Spacing.xs,
  }
});
