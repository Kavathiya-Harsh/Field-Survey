import React, { memo } from 'react';
import * as Haptics from 'expo-haptics';
import { StyleSheet, TouchableOpacity, ViewStyle, StyleProp } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Shadows } from '@/theme';
import Animated, { ZoomIn, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

export interface FloatingButtonProps {
  icon?: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  color?: string;
}

export const FloatingButton = memo(function FloatingButton({ icon = 'add', onPress, style, color }: FloatingButtonProps) {
  const { colors } = useTheme();
  
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  const handlePressIn = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    scale.value = withSpring(0.9, { damping: 15, stiffness: 300 });
  };
  
  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  };

  return (
    <Animated.View 
      entering={ZoomIn.duration(400).springify().damping(12)}
      style={[
        styles.container,
        style
      ]}
    >
      <Animated.View style={[
        { flex: 1, borderRadius: 28, backgroundColor: color || colors.primary },
        Shadows.md,
        animatedStyle
      ]}>
        <TouchableOpacity
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel={icon === 'add' ? 'Create new item' : `Action: ${icon}`}
          activeOpacity={0.9}
          style={styles.innerButton}
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
        >
          <Ionicons name={icon} size={28} color="#ffffff" />
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    zIndex: 1000,
  },
  innerButton: {
    width: '100%',
    height: '100%',
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
