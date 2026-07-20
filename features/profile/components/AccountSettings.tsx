import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { User, Bell, Globe, Palette, Database } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Shadows } from '@/theme';
import { SettingsRow } from './SettingsRow';

export const AccountSettings = () => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[Typography.styles.h3, { color: colors.text, marginHorizontal: Spacing.lg, marginBottom: Spacing.md }]}>
        Account Settings
      </Text>
      
      <Animated.View 
        entering={FadeInDown.delay(800).springify()}
        style={[styles.group, { ...Shadows.sm }]}
      >
        <SettingsRow icon={User} title="Edit Profile" description="Update your personal details" isFirst onPress={() => {}} />
        <SettingsRow icon={Bell} title="Notifications" description="Manage alerts & emails" onPress={() => {}} />
        <SettingsRow icon={Globe} title="Language" description="English (US)" onPress={() => {}} />
        <SettingsRow icon={Palette} title="Appearance" description="System Default" onPress={() => {}} />
        <SettingsRow icon={Database} title="Storage & Data" description="Manage sync settings" isLast onPress={() => {}} />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: Spacing.xl,
  },
  group: {
    marginHorizontal: Spacing.lg,
    borderRadius: 16, // Radius.lg
  }
});
