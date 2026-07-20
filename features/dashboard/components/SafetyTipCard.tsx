import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius, Shadows } from '@/theme';

const TIPS = [
  { icon: 'camera-outline' as const, text: 'Remember to capture at least three site photos for each survey.' },
  { icon: 'location-outline' as const, text: 'Verify GPS accuracy before submitting the survey.' },
  { icon: 'document-text-outline' as const, text: 'Always review notes before final submission.' },
  { icon: 'water-outline' as const, text: 'Stay hydrated during long field inspections.' },
  { icon: 'shield-checkmark-outline' as const, text: 'Wear safety gear before entering the construction site.' },
  { icon: 'battery-charging-outline' as const, text: 'Charge your device fully before heading to the field.' },
];

export const SafetyTipCard = React.memo(function SafetyTipCard() {
  const { colors, isDark } = useTheme();
  const dayIndex = new Date().getDate() % TIPS.length;
  const tip = TIPS[dayIndex];

  return (
    <Animated.View entering={FadeInDown.delay(900).duration(400).springify()} style={[styles.card, { backgroundColor: isDark ? '#0F766E15' : '#F0FDFA', borderColor: isDark ? '#0F766E30' : '#CCFBF1' }]}>
      <View style={styles.row}>
        <View style={[styles.iconCircle, { backgroundColor: '#0F766E20' }]}>
          <Ionicons name={tip.icon} size={20} color="#0F766E" />
        </View>
        <View style={styles.textContainer}>
          <Text style={[styles.label, { color: '#0F766E' }]}>Daily Tip</Text>
          <Text style={[styles.tipText, { color: isDark ? '#5EEAD4' : '#134E4A' }]}>{tip.text}</Text>
        </View>
      </View>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  card: {
    marginHorizontal: Spacing.lg,
    borderRadius: Radius.card,
    borderWidth: 1,
    padding: Spacing.lg,
    marginBottom: Spacing.xxl,
  },
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  iconCircle: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: Spacing.md },
  textContainer: { flex: 1 },
  label: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
  tipText: { fontSize: 14, fontWeight: '400', lineHeight: 20, marginTop: 4 },
});
