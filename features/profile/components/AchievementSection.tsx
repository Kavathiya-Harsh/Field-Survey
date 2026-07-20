import React from 'react';
import { View, StyleSheet, Text, ScrollView } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Award, Star, MapPin, Camera, Activity } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';
import { useAchievements } from '../hooks/useAchievements';

export const AchievementSection = () => {
  const { colors, isDark } = useTheme();
  const achievements = useAchievements();

  const getIcon = (name: string, color: string) => {
    switch (name) {
      case 'Award': return <Award size={28} color={color} />;
      case 'Star': return <Star size={28} color={color} />;
      case 'MapPin': return <MapPin size={28} color={color} />;
      case 'Camera': return <Camera size={28} color={color} />;
      case 'Activity': return <Activity size={28} color={color} />;
      default: return <Award size={28} color={color} />;
    }
  };

  return (
    <View style={styles.container}>
      <Text style={[Typography.styles.h3, { color: colors.text, marginHorizontal: Spacing.lg, marginBottom: Spacing.md }]}>
        Achievements
      </Text>
      
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {achievements.map((item, index) => {
          const isCompleted = item.isCompleted;
          const badgeColor = isCompleted ? colors.warning : colors.border;
          
          return (
            <Animated.View
              key={item.id}
              entering={FadeInDown.delay(index * 100).springify()}
              style={[styles.badgeCard, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm }]}
            >
              <View style={[styles.iconWrapper, { borderColor: badgeColor, backgroundColor: isCompleted ? badgeColor + '15' : colors.background }]}>
                {getIcon(item.iconName, isCompleted ? badgeColor : colors.textTertiary)}
              </View>
              <Text style={[Typography.styles.body2, { color: colors.text, fontWeight: '600', marginTop: Spacing.sm, textAlign: 'center' }]} numberOfLines={1}>
                {item.title}
              </Text>
              
              <View style={[styles.progressTrack, { backgroundColor: colors.border }]}>
                <View style={[styles.progressBar, { backgroundColor: badgeColor, width: `${(item.progress / item.maxProgress) * 100}%` }]} />
              </View>
              <Text style={[Typography.styles.caption, { color: colors.textTertiary, marginTop: 4, fontSize: 10 }]}>
                {item.progress} / {item.maxProgress}
              </Text>
            </Animated.View>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: Spacing.xl,
  },
  scrollContent: {
    paddingLeft: Spacing.lg,
    paddingRight: Spacing.md,
  },
  badgeCard: {
    width: 130,
    marginRight: Spacing.md,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  iconWrapper: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressTrack: {
    width: '100%',
    height: 4,
    borderRadius: 2,
    marginTop: Spacing.sm,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 2,
  }
});
