import React, { useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Animated, { FadeInDown, useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius, Shadows } from '@/theme';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface QuickAction {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  subtitle: string;
  color: string;
  onPress: () => void;
}

interface QuickActionsProps {
  actions: QuickAction[];
}

function ActionTile({ action, delay }: { action: QuickAction; delay: number }) {
  const { colors, isDark } = useTheme();
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const handlePressIn = useCallback(() => {
    scale.value = withSpring(0.93, { damping: 15, stiffness: 300 });
  }, []);

  const handlePressOut = useCallback(() => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  }, []);

  return (
    <Animated.View entering={FadeInDown.delay(delay).duration(400).springify()}>
      <AnimatedTouchable
        activeOpacity={0.9}
        onPress={action.onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[styles.tile, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm }, animatedStyle]}
      >
        <View style={[styles.iconCircle, { backgroundColor: action.color + '12' }]}>
          <Ionicons name={action.icon} size={24} color={action.color} />
        </View>
        <Text style={[styles.tileLabel, { color: colors.text }]}>{action.label}</Text>
        <Text style={[styles.tileSub, { color: colors.textTertiary }]}>{action.subtitle}</Text>
      </AnimatedTouchable>
    </Animated.View>
  );
}

export const QuickActions = React.memo(function QuickActions({ actions }: QuickActionsProps) {
  return (
    <View style={styles.container}>
      <Text style={[styles.sectionTitle, { color: '#64748B' }]}>Quick Actions</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {actions.map((action, idx) => (
          <ActionTile key={action.id} action={action} delay={200 + idx * 80} />
        ))}
      </ScrollView>
    </View>
  );
});

const styles = StyleSheet.create({
  container: { marginBottom: Spacing.lg },
  sectionTitle: { fontSize: 13, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.8, paddingHorizontal: Spacing.lg, marginBottom: Spacing.sm },
  scroll: { paddingHorizontal: Spacing.lg, gap: Spacing.sm },
  tile: { width: 100, padding: Spacing.md, borderRadius: Radius.card, alignItems: 'center' },
  iconCircle: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.sm },
  tileLabel: { fontSize: 13, fontWeight: '600' },
  tileSub: { fontSize: 10, fontWeight: '500', marginTop: 2 },
});
