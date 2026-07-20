import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ClipboardCheck, MapPin, Camera, Star } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';
import { ProfileStats as IProfileStats } from '../types';

interface ProfileStatsProps {
  stats: IProfileStats;
  delay?: number;
}

export const ProfileStats: React.FC<ProfileStatsProps> = ({ stats, delay = 0 }) => {
  const { colors, isDark } = useTheme();

  const StatBox = ({ title, value, icon: Icon, color, boxDelay }: any) => (
    <Animated.View 
      entering={FadeInDown.delay(boxDelay).springify()}
      style={[styles.statBox, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm }]}
    >
      <View style={[styles.iconWrapper, { backgroundColor: color + '15' }]}>
        <Icon size={20} color={color} />
      </View>
      <Text style={[Typography.styles.h1, { color: colors.text, marginTop: Spacing.sm }]}>
        {value}
      </Text>
      <Text style={[Typography.styles.caption, { color: colors.textSecondary, marginTop: 2 }]}>
        {title}
      </Text>
    </Animated.View>
  );

  return (
    <View style={styles.container}>
      <Text style={[Typography.styles.h3, { color: colors.text, marginHorizontal: Spacing.lg, marginBottom: Spacing.md }]}>
        Performance
      </Text>
      <View style={styles.grid}>
        <StatBox 
          title="Surveys Done" 
          value={stats.completedSurveys} 
          icon={ClipboardCheck} 
          color={colors.primary} 
          boxDelay={delay} 
        />
        <StatBox 
          title="Favorites" 
          value={stats.favoriteSurveys} 
          icon={Star} 
          color={colors.warning} 
          boxDelay={delay + 100} 
        />
        <StatBox 
          title="Saved Locations" 
          value={stats.locationsSaved} 
          icon={MapPin} 
          color={colors.success} 
          boxDelay={delay + 200} 
        />
        <StatBox 
          title="Photos Taken" 
          value={stats.photosCaptured} 
          icon={Camera} 
          color={colors.accent} 
          boxDelay={delay + 300} 
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: Spacing.xl,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.lg - Spacing.xs, // Adjust for inner gap
  },
  statBox: {
    width: '46%', // approximate 2 columns with gap
    margin: '2%',
    padding: Spacing.md,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  }
});
