import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Skeleton } from '@/components/ui/Skeleton';
import { Spacing, Radius } from '@/theme';
import { useTheme } from '@/hooks/useTheme';

export const ProfileSkeleton = () => {
  const { colors } = useTheme();
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Skeleton width="100%" height={140} style={{ borderBottomLeftRadius: Radius.lg, borderBottomRightRadius: Radius.lg }} />
        <View style={styles.avatarWrapper}>
          <Skeleton width={100} height={100} style={{ borderRadius: 50, borderWidth: 4, borderColor: colors.background }} />
        </View>
      </View>

      <View style={styles.content}>
        <Skeleton width={180} height={24} style={{ alignSelf: 'center', marginBottom: Spacing.xs }} />
        <Skeleton width={120} height={16} style={{ alignSelf: 'center', marginBottom: Spacing.xl }} />

        <Skeleton width="100%" height={24} style={{ marginBottom: Spacing.md }} />
        <Skeleton width="100%" height={56} style={{ borderRadius: Radius.md, marginBottom: Spacing.md }} />
        <Skeleton width="100%" height={56} style={{ borderRadius: Radius.md, marginBottom: Spacing.md }} />
        <Skeleton width="100%" height={56} style={{ borderRadius: Radius.md, marginBottom: Spacing.xl }} />

        <Skeleton width="100%" height={24} style={{ marginBottom: Spacing.md }} />
        <Skeleton width="100%" height={56} style={{ borderRadius: Radius.md, marginBottom: Spacing.md }} />
        <Skeleton width="100%" height={56} style={{ borderRadius: Radius.md, marginBottom: Spacing.md }} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    position: 'relative',
    marginBottom: 60,
  },
  avatarWrapper: {
    position: 'absolute',
    bottom: -50,
    alignSelf: 'center',
  },
  content: {
    paddingHorizontal: Spacing.lg,
  },
});
