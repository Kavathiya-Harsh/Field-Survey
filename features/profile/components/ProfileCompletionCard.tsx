import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { AlertCircle, ChevronRight } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';
import { UserProfile } from '../types';

interface ProfileCompletionCardProps {
  profile: UserProfile;
  delay?: number;
}

export const ProfileCompletionCard: React.FC<ProfileCompletionCardProps> = ({ profile, delay = 0 }) => {
  const { colors, isDark } = useTheme();

  // Calculate completion
  const fieldsToCheck = [
    profile.firstName, profile.lastName, profile.email, profile.phone,
    profile.dob, profile.gender, profile.jobTitle, profile.company,
    profile.experienceYears, profile.country, profile.emergencyContactName
  ];
  
  const filledFields = fieldsToCheck.filter(Boolean).length;
  const completionPercentage = Math.round((filledFields / fieldsToCheck.length) * 100);
  const isComplete = completionPercentage === 100;

  if (isComplete) return null; // Don't show if 100% complete

  return (
    <Animated.View 
      entering={FadeInDown.delay(delay).springify()}
      style={[styles.container, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm }]}
    >
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <AlertCircle size={20} color={colors.warning} style={{ marginRight: 8 }} />
          <Text style={[Typography.styles.h3, { color: colors.text }]}>
            Profile Completion
          </Text>
        </View>
        <Text style={[Typography.styles.h2, { color: colors.warning }]}>
          {completionPercentage}%
        </Text>
      </View>

      <View style={[styles.progressTrack, { backgroundColor: colors.border }]}>
        <View style={[styles.progressBar, { backgroundColor: colors.warning, width: `${completionPercentage}%` }]} />
      </View>

      <View style={styles.footer}>
        <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>
          Complete your profile to unlock all features.
        </Text>
        <ChevronRight size={16} color={colors.textTertiary} />
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: Spacing.lg,
    padding: Spacing.lg,
    borderRadius: Radius.lg,
    marginTop: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    width: '100%',
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.md,
  }
});
