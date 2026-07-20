import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius } from '@/theme';

export function AppInfoCard() {
  const { colors, isDark } = useTheme();

  return (
    <Animated.View entering={FadeInDown.delay(700).duration(500)} style={styles.container}>
      <View style={[styles.card, { backgroundColor: isDark ? colors.surface : 'transparent', borderWidth: isDark ? 0 : 1, borderColor: colors.border }]}>
        <View style={styles.header}>
          <Ionicons name="apps" size={24} color={colors.primary} />
          <Text style={[Typography.styles.h2, { color: colors.text, marginLeft: Spacing.sm }]}>Smart Survey</Text>
        </View>

        <View style={styles.row}>
          <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>Version</Text>
          <Text style={[Typography.styles.body, { color: colors.text, fontWeight: '500' }]}>1.0.0 (Build 42)</Text>
        </View>
        <View style={styles.row}>
          <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>Framework</Text>
          <Text style={[Typography.styles.body, { color: colors.text, fontWeight: '500' }]}>Expo SDK 51 / React Native</Text>
        </View>
        <View style={styles.row}>
          <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>Developer</Text>
          <Text style={[Typography.styles.body, { color: colors.text, fontWeight: '500' }]}>Harsh Kavathiya</Text>
        </View>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <View style={styles.linksRow}>
          <TouchableOpacity><Text style={[Typography.styles.small, { color: colors.primary }]}>Privacy Policy</Text></TouchableOpacity>
          <View style={[styles.dot, { backgroundColor: colors.textDisabled }]} />
          <TouchableOpacity><Text style={[Typography.styles.small, { color: colors.primary }]}>Terms of Service</Text></TouchableOpacity>
          <View style={[styles.dot, { backgroundColor: colors.textDisabled }]} />
          <TouchableOpacity><Text style={[Typography.styles.small, { color: colors.primary }]}>Licenses</Text></TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
  },
  card: {
    padding: Spacing.lg,
    borderRadius: Radius.card,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  divider: {
    height: 1,
    width: '100%',
    marginVertical: Spacing.md,
  },
  linksRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginHorizontal: Spacing.md,
  },
});
