import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { HelpCircle, Bug, FileText, Info } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Shadows } from '@/theme';
import { SettingsRow } from './SettingsRow';

export const SupportSection = () => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[Typography.styles.h3, { color: colors.text, marginHorizontal: Spacing.lg, marginBottom: Spacing.md }]}>
        Support & About
      </Text>
      
      <Animated.View 
        entering={FadeInDown.delay(1000).springify()}
        style={[styles.group, { ...Shadows.sm }]}
      >
        <SettingsRow icon={HelpCircle} title="Help Center" isFirst onPress={() => {}} />
        <SettingsRow icon={Bug} title="Report a Bug" onPress={() => {}} />
        <SettingsRow icon={FileText} title="Privacy & Terms" onPress={() => {}} />
        <SettingsRow icon={Info} title="App Version" description="v2.4.1 (Build 8902)" isLast onPress={() => {}} />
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
