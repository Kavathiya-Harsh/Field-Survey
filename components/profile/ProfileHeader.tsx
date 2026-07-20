import React from 'react';
import { View, Text, StyleSheet, Image, Dimensions } from 'react-native';
import Animated, { FadeInDown, withRepeat, withTiming, useSharedValue, useAnimatedStyle, Easing } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Shadows, Radius } from '@/theme';

const { width } = Dimensions.get('window');

export function ProfileHeader() {
  const { colors, isDark } = useTheme();

  // Floating background shape animations
  const floatY = useSharedValue(0);
  React.useEffect(() => {
    floatY.value = withRepeat(
      withTiming(-20, { duration: 4000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, []);

  const animatedShapeStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatY.value }],
  }));

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric',
  });

  return (
    <View style={styles.container}>
      {/* Animated Gradient Background */}
      <View style={styles.backgroundContainer}>
        <LinearGradient
          colors={[colors.primary + '30', colors.background]}
          style={StyleSheet.absoluteFill}
        />
        <Animated.View style={[styles.blob1, { backgroundColor: colors.secondary + '40' }, animatedShapeStyle]} />
        <Animated.View style={[styles.blob2, { backgroundColor: colors.primary + '40' }, animatedShapeStyle]} />
      </View>

      <BlurView intensity={isDark ? 20 : 60} tint={isDark ? 'dark' : 'light'} style={styles.blurOverlay}>
        <Animated.View entering={FadeInDown.duration(600).springify().damping(15)} style={styles.content}>
          
          <View style={styles.dateBadge}>
            <Text style={[Typography.styles.small, { color: colors.textSecondary }]}>{currentDate}</Text>
          </View>

          <View style={styles.avatarContainer}>
            <View style={[styles.avatarRing, { borderColor: colors.primary, ...Shadows.lg }]}>
              {/* Fallback initials since we don't have a URI */}
              <View style={[styles.avatarPlaceholder, { backgroundColor: colors.surface }]}>
                <Text style={[Typography.styles.h1, { color: colors.primary }]}>HK</Text>
              </View>
            </View>
            
            {/* Badges */}
            <View style={[styles.onlineIndicator, { borderColor: colors.surface }]} />
            <View style={[styles.verifiedBadge, { backgroundColor: colors.primary, borderColor: colors.surface }]}>
              <Ionicons name="checkmark-sharp" size={14} color="#fff" />
            </View>
          </View>

          <View style={styles.infoContainer}>
            <View style={styles.nameRow}>
              <Text style={[Typography.styles.display, { color: colors.text }]}>Harsh Kavathiya</Text>
            </View>
            
            <View style={styles.rolePill}>
              <Text style={[Typography.styles.caption, { color: colors.primary }]}>Frontend Developer</Text>
            </View>

            <View style={styles.metaContainer}>
              <Text style={[Typography.styles.body, { color: colors.textSecondary }]}>ID: 22012011107</Text>
              <View style={[styles.dot, { backgroundColor: colors.textTertiary }]} />
              <Text style={[Typography.styles.body, { color: colors.textSecondary }]}>harsh@email.com</Text>
            </View>
            
            <Text style={[Typography.styles.body, { color: colors.text, marginTop: Spacing.md, fontWeight: '500' }]}>
              {getGreeting()} 👋
            </Text>
          </View>

        </Animated.View>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    overflow: 'hidden',
  },
  backgroundContainer: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  blob1: {
    position: 'absolute',
    top: -50,
    left: -50,
    width: 200,
    height: 200,
    borderRadius: 100,
    opacity: 0.8,
  },
  blob2: {
    position: 'absolute',
    top: 50,
    right: -80,
    width: 250,
    height: 250,
    borderRadius: 125,
    opacity: 0.6,
  },
  blurOverlay: {
    paddingTop: 80,
    paddingBottom: Spacing.xl,
    paddingHorizontal: Spacing.lg,
  },
  content: {
    alignItems: 'center',
    marginTop: Spacing.xl,
  },
  dateBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(100,116,139,0.1)',
    marginBottom: Spacing.xl,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: Spacing.lg,
  },
  avatarRing: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    padding: 3,
    backgroundColor: 'transparent',
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    borderRadius: 55,
    justifyContent: 'center',
    alignItems: 'center',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#16A34A', // Success color
    borderWidth: 3,
    zIndex: 2,
  },
  verifiedBadge: {
    position: 'absolute',
    top: 0,
    right: -5,
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  infoContainer: {
    alignItems: 'center',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  rolePill: {
    backgroundColor: 'rgba(37,99,235,0.1)',
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: Radius.full,
    marginBottom: Spacing.md,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginHorizontal: Spacing.sm,
  },
});
