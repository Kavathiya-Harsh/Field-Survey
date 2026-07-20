import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius } from '@/theme';
import { useRouter } from 'expo-router';
import { useProfileStore } from '@/store/profile.store';

export function DrawerHeader() {
  const { colors, isDark } = useTheme();
  const router = useRouter();
  const profile = useProfileStore((state) => state.profile);
  const fullName = profile.firstName || profile.lastName ? `${profile.firstName} ${profile.lastName}`.trim() : 'User';

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        activeOpacity={0.7}
        onPress={() => router.push('/profile')}
        style={[styles.profileCard, { backgroundColor: isDark ? colors.surface : '#F3F4F6' }]}
      >
        <View style={styles.imageContainer}>
          <Image
            source={profile.photoUri ? { uri: profile.photoUri } : { uri: 'https://i.pravatar.cc/150?img=11' }}
            style={styles.profileImage}
            contentFit="cover"
            transition={200}
          />
          <View style={[styles.statusIndicator, { borderColor: isDark ? colors.surface : '#F3F4F6' }]} />
        </View>

        <View style={styles.infoContainer}>
          <Text style={[Typography.styles.label, { color: colors.text, fontSize: 16 }]} numberOfLines={1}>{fullName}</Text>
          <Text style={[Typography.styles.caption, { color: colors.textSecondary }]} numberOfLines={1}>{profile.jobTitle || 'N/A'}</Text>
        </View>

        <View style={styles.chevronContainer}>
          <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 50, // safe area spacing roughly
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.sm,
    borderRadius: Radius.lg,
  },
  imageContainer: {
    position: 'relative',
    marginRight: Spacing.md,
  },
  profileImage: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  statusIndicator: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#22C55E',
    borderWidth: 2,
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  chevronContainer: {
    paddingLeft: Spacing.sm,
  }
});
