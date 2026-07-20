import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Shield, Key, Smartphone, Fingerprint } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Shadows } from '@/theme';
import { SettingsRow } from './SettingsRow';

export const SecurityCenter = () => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[Typography.styles.h3, { color: colors.text, marginHorizontal: Spacing.lg, marginBottom: Spacing.md }]}>
        Security Center
      </Text>
      
      <Animated.View 
        entering={FadeInDown.delay(900).springify()}
        style={[styles.group, { ...Shadows.sm }]}
      >
        <SettingsRow icon={Shield} title="Security Status" description="Your account is protected" isFirst onPress={() => {}} />
        <SettingsRow icon={Key} title="Change Password" description="Update your credentials" onPress={() => {}} />
        <SettingsRow icon={Fingerprint} title="Biometric Login" description="Face ID is enabled" onPress={() => {}} />
        <SettingsRow icon={Smartphone} title="Active Devices" description="1 device currently logged in" isLast onPress={() => {}} />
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
    borderRadius: 16,
  }
});
