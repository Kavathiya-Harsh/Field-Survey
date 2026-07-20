import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius, Shadows } from '@/theme';

interface InsightCardProps {
  totalSurveys: number;
  completedThisWeek: number;
  completionRate: number;
}

export const InsightCard = React.memo(function InsightCard({ totalSurveys, completedThisWeek, completionRate }: InsightCardProps) {
  const { colors, isDark } = useTheme();

  const insights: string[] = [];
  if (completedThisWeek > 0) insights.push(`You completed ${completedThisWeek} surveys this week.`);
  if (completionRate >= 80) insights.push('Your completion rate is excellent — keep it up!');
  else if (completionRate >= 50) insights.push('Good progress. Try to close out remaining pending surveys.');
  else if (totalSurveys > 0) insights.push('Focus on completing pending surveys to improve your rate.');
  if (totalSurveys === 0) insights.push('Create your first survey to start tracking your performance.');

  return (
    <Animated.View entering={FadeInDown.delay(800).duration(400).springify()} style={[styles.card, { backgroundColor: isDark ? colors.surface : '#ffffff', borderColor: isDark ? colors.border : '#F1F5F9', ...Shadows.sm }]}>
      <View style={styles.headerRow}>
        <View style={[styles.iconCircle, { backgroundColor: '#8B5CF6' + '15' }]}>
          <Ionicons name="bulb-outline" size={18} color="#8B5CF6" />
        </View>
        <Text style={[styles.title, { color: colors.text }]}>Insights</Text>
      </View>

      {insights.map((text, idx) => (
        <View key={idx} style={styles.insightRow}>
          <View style={[styles.dot, { backgroundColor: colors.primary }]} />
          <Text style={[styles.insightText, { color: colors.textSecondary }]}>{text}</Text>
        </View>
      ))}
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  card: {
    marginHorizontal: Spacing.lg,
    borderRadius: Radius.card,
    borderWidth: 1,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.md },
  iconCircle: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginRight: Spacing.sm },
  title: { fontSize: 16, fontWeight: '700' },
  insightRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: Spacing.sm },
  dot: { width: 6, height: 6, borderRadius: 3, marginTop: 6, marginRight: Spacing.sm },
  insightText: { fontSize: 14, fontWeight: '400', flex: 1, lineHeight: 20 },
});
