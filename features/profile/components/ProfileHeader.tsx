import React from 'react';
import { View, StyleSheet, Text, Image, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Camera, CheckCircle2, Shield } from 'lucide-react-native';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';
import { UserProfile } from '@/features/profile/types';

interface ProfileHeaderProps {
  profile: UserProfile;
  onEditPhoto?: () => void;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({ profile, onEditPhoto }) => {
  const { colors, isDark } = useTheme();

  return (
    <View style={styles.container}>
      {/* Gradient Background */}
      <Animated.View entering={FadeIn.duration(600)}>
        <LinearGradient
          colors={[colors.primary, isDark ? colors.primaryContainer : colors.primaryLight]}
          style={styles.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
      </Animated.View>

      {/* Profile Info Card (overlaps gradient) */}
      <Animated.View 
        entering={FadeInDown.duration(700).springify().damping(14).stiffness(120)}
        style={[styles.card, { backgroundColor: colors.surface, ...Shadows.lg }]}
      >
        
        {/* Avatar Section */}
        <View style={styles.avatarContainer}>
          <View style={[styles.avatarWrapper, { borderColor: colors.surface }]}>
            {profile.photoUri ? (
              <Image source={{ uri: profile.photoUri }} style={styles.avatar} />
            ) : (
              <View style={[styles.avatarPlaceholder, { backgroundColor: colors.primaryContainer }]}>
                <Text style={[Typography.styles.h1, { color: colors.primary, fontSize: 40 }]}>
                  {profile.firstName?.charAt(0) || 'U'}
                </Text>
              </View>
            )}

            {/* Online Badge */}
            <View style={[styles.onlineBadge, { borderColor: colors.surface, backgroundColor: colors.success }]} />

            {/* Edit Photo Overlay */}
            {onEditPhoto && (
              <TouchableOpacity
                style={[styles.cameraBtn, { backgroundColor: colors.primary, borderColor: colors.surface }]}
                onPress={onEditPhoto}
                activeOpacity={0.8}
              >
                <Camera size={14} color="#FFFFFF" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* User Details */}
        <View style={styles.detailsContainer}>
          <View style={styles.nameRow}>
            <Text style={[Typography.styles.h2, { color: colors.text }]}>
              {profile.firstName || 'Unknown'} {profile.lastName || 'User'}
            </Text>
            {profile.isVerified !== false && (
              <CheckCircle2 size={18} color={colors.primary} style={{ marginLeft: 6 }} />
            )}
          </View>

          <Text style={[Typography.styles.body, { color: colors.textSecondary, marginTop: 2 }]}>
            {profile.jobTitle || 'No Title'}
          </Text>

          <View style={[styles.idBadge, { backgroundColor: colors.primaryContainer, marginTop: Spacing.md }]}>
            <Shield size={14} color={colors.primary} style={{ marginRight: 6 }} />
            <Text style={[Typography.styles.caption, { color: colors.primary, fontWeight: '600' }]}>
              ID: {profile.employeeId || 'N/A'}
            </Text>
          </View>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingBottom: Spacing.xl,
  },
  gradient: {
    height: 140,
    width: '100%',
  },
  card: {
    marginHorizontal: Spacing.lg,
    marginTop: -50,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    alignItems: 'center',
  },
  avatarContainer: {
    marginTop: -50, // Pull up into gradient
    alignItems: 'center',
  },
  avatarWrapper: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    position: 'relative',
    ...Shadows.sm,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 50,
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 3,
  },
  cameraBtn: {
    position: 'absolute',
    bottom: 0,
    right: -10,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailsContainer: {
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  idBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radius.full,
  },
});
