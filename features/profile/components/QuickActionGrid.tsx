import React from 'react';
import { View, StyleSheet, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

import { Edit3, Star, Clock, MapPin, Camera, FileDown, Shield, Settings } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';



const ActionCard = ({ icon: Icon, title, description, onPress, color, delay }: any) => {
  const { colors, isDark } = useTheme();


  

  const handlePressIn = () => {

  };

  const handlePressOut = () => {

  };

  return (
    <View>
      <TouchableOpacity
        style={[
          styles.actionCard,
          { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm }]}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        <View style={[styles.iconWrapper, { backgroundColor: color + '15' }]}>
          <Icon size={24} color={color} />
        </View>
        <Text style={[Typography.styles.body, { color: colors.text, marginTop: Spacing.sm, fontWeight: '600' }]}>
          {title}
        </Text>
        <Text style={[Typography.styles.caption, { color: colors.textSecondary, marginTop: 2 }]} numberOfLines={1}>
          {description}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export const QuickActionGrid = () => {
  const { colors } = useTheme();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={[Typography.styles.h3, { color: colors.text, marginHorizontal: Spacing.lg, marginBottom: Spacing.md }]}>
        Quick Actions
      </Text>
      <View style={styles.grid}>
        <ActionCard
          icon={Edit3}
          title="Edit Profile"
          description="Update details"
          color={colors.primary}
          onPress={() => router.push('/edit-profile')}
          delay={400}
        />
        <ActionCard
          icon={Star}
          title="Favorites"
          description="Saved surveys"
          color={colors.warning}
          onPress={() => router.push('/(drawer)/favorites')}
          delay={450}
        />
        <ActionCard
          icon={Clock}
          title="History"
          description="Past surveys"
          color={colors.textSecondary}
          onPress={() => router.push('/(drawer)/history')}
          delay={500}
        />
        <ActionCard
          icon={MapPin}
          title="Locations"
          description="Saved places"
          color={colors.success}
          onPress={() => router.push('/(drawer)/location')}
          delay={550}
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
    paddingHorizontal: Spacing.lg - Spacing.xs,
  },
  actionCard: {
    width: '46%',
    margin: '2%',
    padding: Spacing.md,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  }
});
