import React from 'react';
import { View, StyleSheet, Text, Image, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Camera, CheckCircle2, Shield, Edit2 } from 'lucide-react-native';
import Animated, { FadeInDown, FadeIn, interpolate, Extrapolation } from 'react-native-reanimated';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';
import { UserProfile } from '../types';

interface ProfileHeroProps {
  profile: UserProfile;
  scrollY?: Animated.SharedValue<number>;
  onEditPhoto?: () => void;
  onEditProfile?: () => void;
}

export const ProfileHero: React.FC<ProfileHeroProps> = ({ profile, scrollY, onEditPhoto, onEditProfile }) => {
  const { colors, isDark } = useTheme();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const headerStyle = scrollY ? {
    transform: [
      {
        translateY: interpolate(scrollY.value, [-100, 0, 100], [-50, 0, 0], Extrapolation.CLAMP),
      },
      {
        scale: interpolate(scrollY.value, [-100, 0], [1.2, 1], Extrapolation.CLAMP),
      }
    ]
  } : {};

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.gradientContainer, headerStyle]}>
        <LinearGradient
          colors={[colors.primary, isDark ? colors.primaryContainer : colors.primaryLight]}
          style={styles.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
      </Animated.View>

      <Animated.View 
        entering={FadeInDown.duration(700).springify().damping(14).stiffness(120)}
        style={[styles.card, { backgroundColor: colors.surface, ...Shadows.lg }]}
      >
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

            <View style={[styles.onlineBadge, { borderColor: colors.surface, backgroundColor: colors.success }]} />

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

        <View style={styles.detailsContainer}>
          <Text style={[Typography.styles.caption, { color: colors.textSecondary, marginBottom: 4 }]}>
            {getGreeting()},
          </Text>
          <View style={styles.nameRow}>
            <Text style={[Typography.styles.h1, { color: colors.text, fontSize: 24 }]}>
              {profile.firstName || 'Unknown'} {profile.lastName || 'User'}
            </Text>
            {profile.isVerified !== false && (
              <CheckCircle2 size={20} color={colors.primary} style={{ marginLeft: 8 }} />
            )}
          </View>

          <Text style={[Typography.styles.body, { color: colors.textSecondary, marginTop: 4, textAlign: 'center' }]}>
            {profile.jobTitle || 'No Title'} at {profile.company || 'Unknown Company'}
          </Text>

          <View style={styles.badgeRow}>
            <View style={[styles.idBadge, { backgroundColor: colors.primaryContainer }]}>
              <Shield size={14} color={colors.primary} style={{ marginRight: 6 }} />
              <Text style={[Typography.styles.caption, { color: colors.primary, fontWeight: '600' }]}>
                ID: {profile.employeeId || 'N/A'}
              </Text>
            </View>
            {onEditProfile && (
              <TouchableOpacity 
                style={[styles.editBtn, { backgroundColor: colors.background }]}
                onPress={onEditProfile}
              >
                <Edit2 size={14} color={colors.textSecondary} style={{ marginRight: 6 }} />
                <Text style={[Typography.styles.caption, { color: colors.textSecondary, fontWeight: '600' }]}>
                  Edit
                </Text>
              </TouchableOpacity>
            )}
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
  gradientContainer: {
    height: 160,
    width: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  card: {
    marginHorizontal: Spacing.lg,
    marginTop: 100, // pushed down to overlap gradient
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    alignItems: 'center',
  },
  avatarContainer: {
    marginTop: -55, 
    alignItems: 'center',
  },
  avatarWrapper: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 4,
    position: 'relative',
    ...Shadows.sm,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 55,
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    borderRadius: 55,
    justifyContent: 'center',
    alignItems: 'center',
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 3,
  },
  cameraBtn: {
    position: 'absolute',
    bottom: 0,
    right: -10,
    width: 36,
    height: 36,
    borderRadius: 18,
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
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.lg,
    gap: Spacing.sm,
  },
  idBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: 8,
    borderRadius: Radius.full,
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: 8,
    borderRadius: Radius.full,
  }
});
