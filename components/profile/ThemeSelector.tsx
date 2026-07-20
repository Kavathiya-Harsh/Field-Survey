import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Appearance } from 'react-native';
import Animated, { FadeInDown, useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';

const OPTIONS = ['System', 'Light', 'Dark'];

export function ThemeSelector() {
  const { colors, isDark } = useTheme();
  
  // Determine initial state based on current theme, assuming no strict system preference stored yet.
  const [selectedIndex, setSelectedIndex] = useState(isDark ? 2 : 1);
  const slideAnim = useSharedValue(selectedIndex);

  useEffect(() => {
    slideAnim.value = withSpring(selectedIndex, { damping: 15, stiffness: 300 });
    
    // Simulate Theme Switch
    if (selectedIndex === 1 && isDark) {
      Appearance.setColorScheme('light');
    } else if (selectedIndex === 2 && !isDark) {
      Appearance.setColorScheme('dark');
    }
    // 'System' logic would hook into actual device settings via Appearance
  }, [selectedIndex]);

  const animatedSliderStyle = useAnimatedStyle(() => {
    return {
      left: `${(slideAnim.value / 3) * 100}%`,
    };
  });

  return (
    <Animated.View entering={FadeInDown.delay(600).duration(500)} style={styles.container}>
      <Text style={[Typography.styles.h2, { color: colors.text, marginBottom: Spacing.md }]}>Appearance</Text>
      
      <View style={[styles.controlBg, { backgroundColor: isDark ? colors.surface : '#E2E8F0' }]}>
        <Animated.View 
          style={[
            styles.slider, 
            { backgroundColor: isDark ? colors.border : '#ffffff', ...Shadows.sm }, 
            animatedSliderStyle
          ]} 
        />
        
        {OPTIONS.map((option, index) => {
          const isActive = selectedIndex === index;
          return (
            <TouchableOpacity
              key={option}
              activeOpacity={0.8}
              style={styles.optionBtn}
              onPress={() => setSelectedIndex(index)}
            >
              <Text style={[Typography.styles.body, { color: isActive ? colors.text : colors.textSecondary, fontWeight: isActive ? '600' : '400' }]}>
                {option}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  controlBg: {
    flexDirection: 'row',
    height: 48,
    borderRadius: Radius.full,
    padding: 4,
    position: 'relative',
  },
  slider: {
    position: 'absolute',
    width: '33.33%',
    height: '100%',
    top: 4,
    borderRadius: Radius.full,
  },
  optionBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
});
