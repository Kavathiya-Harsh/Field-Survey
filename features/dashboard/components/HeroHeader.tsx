import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Avatar } from '@/components/ui/Avatar';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius, Shadows } from '@/theme';
import { Ionicons } from '@expo/vector-icons';

interface HeroHeaderProps {
  userName: string;
  userRole: string;
  avatarSource?: string | null;
}

export const HeroHeader = React.memo(function HeroHeader({ userName, userRole, avatarSource }: HeroHeaderProps) {
  const { colors, isDark } = useTheme();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Animated.View entering={FadeInDown.duration(500).springify()} style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.profileRow}>
          <Avatar name={userName} source={avatarSource} size={52} style={styles.avatar} />
          <View>
            <Text style={[styles.greeting, { color: colors.textSecondary }]}>{getGreeting()}</Text>
            <Text style={[styles.name, { color: colors.text }]}>{userName} 👋</Text>
            <Text style={[styles.role, { color: colors.textTertiary }]}>{userRole}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.bellBtn, { backgroundColor: isDark ? colors.surface : '#ffffff', borderColor: colors.border, ...Shadows.sm }]}
          activeOpacity={0.7}
        >
          <Ionicons name="notifications-outline" size={22} color={colors.text} />
          <View style={[styles.notifDot, { backgroundColor: colors.error }]} />
        </TouchableOpacity>
      </View>

      <Text style={[styles.date, { color: colors.textTertiary }]}>{currentDate}</Text>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    marginRight: Spacing.md,
  },
  greeting: {
    fontSize: 14,
    fontWeight: '500',
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  role: {
    fontSize: 13,
    fontWeight: '500',
    marginTop: 1,
  },
  bellBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifDot: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: '#ffffff',
  },
  date: {
    fontSize: 13,
    fontWeight: '500',
    marginTop: Spacing.sm,
  },
});
