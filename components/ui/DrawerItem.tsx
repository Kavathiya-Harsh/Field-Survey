import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius } from '@/theme';

interface DrawerItemProps {
  label: string;
  iconName: keyof typeof Ionicons.glyphMap;
  isActive: boolean;
  onPress: () => void;
  hasChevron?: boolean;
  badge?: number;
}

export function DrawerItem({ label, iconName, isActive, onPress, hasChevron, badge }: DrawerItemProps) {
  const { colors } = useTheme();
  
  const scale = useSharedValue(1);

  const handlePressIn = () => {
    scale.value = withSpring(0.97, { damping: 15, stiffness: 200 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 200 });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const activeColor = isActive ? colors.primary : colors.text;
  const activeIconColor = isActive ? colors.primary : colors.textTertiary;
  const backgroundColor = isActive ? colors.primary + '15' : 'transparent';

  return (
    <Animated.View style={[animatedStyle, { marginHorizontal: Spacing.md, marginBottom: 2 }]}>
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        style={({ pressed }) => [
          styles.container,
          { 
            backgroundColor: pressed && !isActive ? colors.border + '50' : backgroundColor,
          }
        ]}
      >
        <View style={styles.content}>
          <Ionicons name={iconName} size={22} color={activeIconColor} style={styles.icon} />
          <Text style={[Typography.styles.body, styles.label, { color: activeColor, fontWeight: isActive ? '600' : '500' }]}>
            {label}
          </Text>
        </View>

        {badge !== undefined && badge > 0 && (
          <View style={[styles.badgeContainer, { backgroundColor: colors.primary }]}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        )}

        {hasChevron && !badge && (
          <Ionicons name="chevron-forward" size={18} color={activeIconColor} opacity={0.5} />
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: Spacing.md,
  },
  label: {
    fontSize: 15,
  },
  badgeContainer: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
});
