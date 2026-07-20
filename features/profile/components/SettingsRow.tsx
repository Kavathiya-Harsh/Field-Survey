import React from 'react';
import { View, StyleSheet, Text, Pressable } from 'react-native';
import Animated, { FadeInDown, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { ChevronRight } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const SettingsRow = ({ icon: Icon, title, description, isFirst = false, isLast = false, onPress, danger = false }: any) => {
  const { colors, isDark } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  return (
    <AnimatedPressable
      style={[
        styles.row,
        { backgroundColor: isDark ? colors.surface : '#ffffff' },
        isFirst && styles.rowFirst,
        isLast && styles.rowLast,
        !isLast && { borderBottomColor: colors.border, borderBottomWidth: 1 },
        animatedStyle
      ]}
      onPress={onPress}
      onPressIn={() => (scale.value = withSpring(0.97, { damping: 15, stiffness: 300 }))}
      onPressOut={() => (scale.value = withSpring(1, { damping: 15, stiffness: 300 }))}
    >
      <View style={[styles.iconWrapper, { backgroundColor: danger ? colors.error + '15' : colors.primary + '15' }]}>
        <Icon size={20} color={danger ? colors.error : colors.primary} />
      </View>
      <View style={styles.textWrapper}>
        <Text style={[Typography.styles.body, { color: danger ? colors.error : colors.text, fontWeight: '500' }]}>
          {title}
        </Text>
        {description && (
          <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>{description}</Text>
        )}
      </View>
      <ChevronRight size={20} color={colors.textTertiary} />
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
  },
  rowFirst: {
    borderTopLeftRadius: Radius.lg,
    borderTopRightRadius: Radius.lg,
  },
  rowLast: {
    borderBottomLeftRadius: Radius.lg,
    borderBottomRightRadius: Radius.lg,
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  textWrapper: {
    flex: 1,
    justifyContent: 'center',
  }
});
