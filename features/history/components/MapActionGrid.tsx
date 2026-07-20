import React from 'react';
import { View, StyleSheet, Text, Pressable } from 'react-native';
import Animated, { FadeInDown, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { Navigation, Share2, Copy, Star } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const ActionButton = ({ icon: Icon, label, color, onPress, delay }: any) => {
  const { colors, isDark } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.92, { damping: 15, stiffness: 300 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  };

  return (
    <Animated.View entering={FadeInDown.delay(delay).springify()}>
      <AnimatedPressable
        style={[
          styles.actionBtn,
          { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm },
          animatedStyle
        ]}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        <View style={[styles.iconWrapper, { backgroundColor: color + '15' }]}>
          <Icon size={24} color={color} />
        </View>
        <Text style={[Typography.styles.caption, { color: colors.text, marginTop: Spacing.sm, fontWeight: '500', textAlign: 'center' }]}>
          {label}
        </Text>
      </AnimatedPressable>
    </Animated.View>
  );
};

interface MapActionGridProps {
  onNavigate: () => void;
  onShare: () => void;
  onCopyAddress: () => void;
  onSaveFavorite: () => void;
  delay?: number;
}

export const MapActionGrid: React.FC<MapActionGridProps> = ({ onNavigate, onShare, onCopyAddress, onSaveFavorite, delay = 0 }) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <ActionButton 
        icon={Navigation} 
        label="Navigate" 
        color={colors.primary} 
        onPress={onNavigate} 
        delay={delay} 
      />
      <ActionButton 
        icon={Copy} 
        label="Copy Address" 
        color={colors.textSecondary} 
        onPress={onCopyAddress} 
        delay={delay + 100} 
      />
      <ActionButton 
        icon={Share2} 
        label="Share" 
        color={colors.success} 
        onPress={onShare} 
        delay={delay + 200} 
      />
      <ActionButton 
        icon={Star} 
        label="Save" 
        color={colors.warning} 
        onPress={onSaveFavorite} 
        delay={delay + 300} 
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  actionBtn: {
    width: '23%',
    paddingVertical: Spacing.md,
    borderRadius: Radius.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  }
});
