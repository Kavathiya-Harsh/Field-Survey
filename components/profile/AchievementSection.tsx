import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';

interface AchievementProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  progress: number;
  color: string;
  delay: number;
}

function AchievementCard({ icon, title, description, progress, color, delay }: AchievementProps) {
  const { colors, isDark } = useTheme();

  return (
    <Animated.View entering={FadeInRight.delay(delay).duration(500).springify()} style={[styles.card, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm }]}>
      <View style={[styles.iconWrapper, { backgroundColor: color + '15' }]}>
        <Ionicons name={icon} size={28} color={color} />
      </View>
      <View style={styles.content}>
        <Text style={[Typography.styles.h3, { color: colors.text, marginBottom: 2 }]}>{title}</Text>
        <Text style={[Typography.styles.caption, { color: colors.textSecondary, marginBottom: Spacing.sm }]}>{description}</Text>
        
        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={[styles.progressBarBg, { backgroundColor: colors.border }]}>
            <View style={[styles.progressBarFill, { backgroundColor: color, width: `${progress}%` }]} />
          </View>
          <Text style={[Typography.styles.small, { color: colors.textTertiary, marginLeft: Spacing.xs, fontSize: 10 }]}>{progress}%</Text>
        </View>
      </View>
    </Animated.View>
  );
}

export function AchievementSection() {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[Typography.styles.h2, { color: colors.text, marginBottom: Spacing.md, paddingHorizontal: Spacing.lg }]}>Achievements</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <AchievementCard 
          delay={400} 
          icon="trophy" 
          title="100 Surveys" 
          description="Complete 100 field surveys" 
          progress={100} 
          color="#F59E0B" // Golden 
        />
        <AchievementCard 
          delay={500} 
          icon="star" 
          title="Top Performer" 
          description="Maintain 95% accuracy rate" 
          progress={98} 
          color={colors.primary} 
        />
        <AchievementCard 
          delay={600} 
          icon="map" 
          title="Location Expert" 
          description="Survey in 10 different zones" 
          progress={70} 
          color={colors.secondary} 
        />
        <AchievementCard 
          delay={700} 
          icon="camera" 
          title="Camera Master" 
          description="Upload 500 high-quality images" 
          progress={45} 
          color={colors.success} 
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: Spacing.lg,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  card: {
    width: 240,
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: Radius.card,
    marginRight: Spacing.md,
  },
  iconWrapper: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  content: {
    flex: 1,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBarBg: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
});
