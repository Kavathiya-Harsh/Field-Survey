import React from 'react';
import { View, StyleSheet, ScrollView, Text, Switch, Appearance } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSettingsStore } from '@/store/settings.store';
import { Card } from '@/components/ui/Card';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing } from '@/theme';
import { Header } from '@/components/ui/Header';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function SettingsScreen() {
  const { colors, isDark } = useTheme();
  const router = useRouter();
  const {
    theme,
    notificationsEnabled,
    savePhotosToGallery,
    setTheme,
    toggleNotifications,
    toggleSavePhotos
  } = useSettingsStore();

  const handleThemeChange = (value: boolean) => {
    const newTheme = value ? 'dark' : 'light';
    setTheme(newTheme);
    Appearance.setColorScheme(newTheme);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <Header
        title="Settings"
        leftElement={
          <Ionicons
            name="arrow-back"
            size={24}
            color={colors.text}
            onPress={() => router.back()}
          />
        }
      />
      <ScrollView contentContainerStyle={styles.content}>

      <Text style={[Typography.styles.h3, { color: colors.text, marginBottom: Spacing.md }]}>Preferences</Text>
      <Card style={styles.card}>
        <View style={styles.settingRow}>
          <View>
            <Text style={[Typography.styles.body, { color: colors.text }]}>Dark Mode</Text>
            <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>Switch between light and dark themes.</Text>
          </View>
          <Switch value={theme === 'dark' || (theme === 'system' && isDark)} onValueChange={handleThemeChange} />
        </View>
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        <View style={styles.settingRow}>
          <View>
            <Text style={[Typography.styles.body, { color: colors.text }]}>Push Notifications</Text>
            <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>Receive alerts for survey tasks.</Text>
          </View>
          <Switch value={notificationsEnabled} onValueChange={toggleNotifications} />
        </View>
      </Card>

      <Text style={[Typography.styles.h3, { color: colors.text, marginBottom: Spacing.md, marginTop: Spacing.xl }]}>Camera & Media</Text>
      <Card style={styles.card}>
        <View style={styles.settingRow}>
          <View>
            <Text style={[Typography.styles.body, { color: colors.text }]}>Save to Gallery</Text>
            <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>Save captured photos to your device.</Text>
          </View>
          <Switch value={savePhotosToGallery} onValueChange={toggleSavePhotos} />
        </View>
      </Card>

      <Text style={[Typography.styles.caption, { color: colors.textTertiary, textAlign: 'center', marginTop: Spacing.xxxl }]}>
        App Version 1.0.0
      </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: Spacing.md },
  card: { padding: Spacing.md },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: Spacing.sm },
  divider: { height: 1, marginVertical: Spacing.xs },
});
