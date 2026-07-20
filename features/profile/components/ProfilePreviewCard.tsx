import React from 'react';
import { View, StyleSheet, Text, Image } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Mail, Phone, MapPin, Briefcase } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';
import { ProfileFormValues } from '@/features/profile/validation/profile.schema';

interface ProfilePreviewCardProps {
  values: Partial<ProfileFormValues>;
}

export const ProfilePreviewCard: React.FC<ProfilePreviewCardProps> = ({ values }) => {
  const { colors, isDark } = useTheme();

  const fullName = [values.firstName, values.lastName].filter(Boolean).join(' ') || 'Your Name';
  const location = [values.city, values.state].filter(Boolean).join(', ') || 'Your Location';

  const InfoItem = ({ icon: Icon, text }: any) => {
    if (!text) return null;
    return (
      <View style={styles.infoItem}>
        <Icon size={14} color={colors.textTertiary} />
        <Text style={[Typography.styles.caption, { color: colors.textSecondary, marginLeft: 6 }]} numberOfLines={1}>
          {text}
        </Text>
      </View>
    );
  };

  return (
    <Animated.View entering={FadeInDown.duration(400).springify()} style={styles.container}>
      <Text style={[Typography.styles.label, { color: colors.textSecondary, marginBottom: Spacing.sm }]}>
        Live Preview
      </Text>
      <View style={[styles.card, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm }]}>
        <View style={styles.header}>
          <View style={[styles.avatarWrapper, { borderColor: colors.primaryContainer }]}>
            {values.photoUri ? (
              <Image source={{ uri: values.photoUri }} style={styles.avatar} />
            ) : (
              <View style={[styles.avatarPlaceholder, { backgroundColor: colors.primaryLight }]}>
                <Text style={[Typography.styles.h2, { color: colors.primaryDark }]}>
                  {fullName.charAt(0).toUpperCase()}
                </Text>
              </View>
            )}
          </View>
          <View style={styles.headerText}>
            <Text style={[Typography.styles.h3, { color: colors.text }]} numberOfLines={1}>
              {fullName}
            </Text>
            <Text style={[Typography.styles.body, { color: colors.primary, marginTop: 2 }]} numberOfLines={1}>
              {values.jobTitle || 'Your Role'}
            </Text>
          </View>
        </View>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <View style={styles.detailsGrid}>
          <InfoItem icon={Mail} text={values.email} />
          <InfoItem icon={Phone} text={values.phone} />
          <InfoItem icon={MapPin} text={location} />
          <InfoItem icon={Briefcase} text={values.department} />
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: Spacing.md,
  },
  card: {
    borderRadius: Radius.lg,
    padding: Spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarWrapper: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    marginRight: Spacing.md,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
    justifyContent: 'center',
  },
  divider: {
    height: 1,
    marginVertical: Spacing.md,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '48%',
    marginBottom: Spacing.xs,
  },
});
