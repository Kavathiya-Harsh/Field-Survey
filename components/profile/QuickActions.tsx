import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Animated, { FadeInRight, useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface ActionCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  color: string;
  delay: number;
}

function ActionCard({ icon, title, subtitle, color, delay }: ActionCardProps) {
  const { colors, isDark } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96, { damping: 15, stiffness: 300 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  };

  return (
    <Animated.View entering={FadeInRight.delay(delay).duration(500).springify()}>
      <AnimatedTouchable 
        activeOpacity={0.9} 
        onPressIn={handlePressIn} 
        onPressOut={handlePressOut}
        style={[styles.card, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm }, animatedStyle]}
      >
        <View style={[styles.iconWrapper, { backgroundColor: color + '15' }]}>
          <Ionicons name={icon} size={24} color={color} />
        </View>
        <View style={styles.cardContent}>
          <Text style={[Typography.styles.h3, { color: colors.text, marginBottom: 2 }]}>{title}</Text>
          <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>{subtitle}</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={colors.textDisabled} />
      </AnimatedTouchable>
    </Animated.View>
  );
}

export function QuickActions() {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[Typography.styles.h2, { color: colors.text, marginBottom: Spacing.md, paddingHorizontal: Spacing.lg }]}>Quick Actions</Text>
      
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <ActionCard delay={400} icon="person" title="Edit Profile" subtitle="Update details" color={colors.primary} />
        <ActionCard delay={500} icon="time" title="View History" subtitle="Past surveys" color={colors.secondary} />
        <ActionCard delay={600} icon="download" title="Export" subtitle="Download CSV" color={colors.success} />
        <ActionCard delay={700} icon="share-social" title="Share" subtitle="Send profile" color={colors.warning} />
        <ActionCard delay={800} icon="cloud-upload" title="Backup" subtitle="Sync to cloud" color={colors.primary} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: Spacing.md,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  card: {
    width: 220,
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: Radius.card,
    marginRight: Spacing.md,
  },
  iconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  cardContent: {
    flex: 1,
    marginRight: Spacing.sm,
  },
});
