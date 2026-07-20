import React from 'react';
import { View, Text, StyleSheet, Pressable, Alert, Appearance } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius } from '@/theme';

export function DrawerFooter() {
  const { colors, isDark } = useTheme();

  const toggleTheme = () => {
    Appearance.setColorScheme(isDark ? 'light' : 'dark');
  };

  const handleLogout = () => {
    Alert.alert(
      "Log Out",
      "Are you sure you want to log out of your account?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Log Out", 
          style: "destructive",
          onPress: () => console.log('Logging out...')
        }
      ]
    );
  };

  return (
    <View style={[styles.container, { borderTopColor: colors.border }]}>
      
      {/* Theme Toggle */}
      <View style={styles.themeToggleContainer}>
        <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>Theme</Text>
        <View style={[styles.themeControls, { backgroundColor: isDark ? colors.surface : '#e2e8f0' }]}>
          <Pressable 
            style={[styles.themeBtn, !isDark && { backgroundColor: '#fff', ...styles.activeShadow }]}
            onPress={() => isDark && toggleTheme()}
          >
            <Ionicons name="sunny" size={16} color={!isDark ? colors.primary : colors.textSecondary} />
            <Text style={[styles.themeText, { color: !isDark ? colors.primary : colors.textSecondary }]}>Light</Text>
          </Pressable>
          <Pressable 
            style={[styles.themeBtn, isDark && { backgroundColor: colors.border, ...styles.activeShadow }]}
            onPress={() => !isDark && toggleTheme()}
          >
            <Ionicons name="moon" size={16} color={isDark ? colors.primary : colors.textSecondary} />
            <Text style={[styles.themeText, { color: isDark ? colors.primary : colors.textSecondary }]}>Dark</Text>
          </Pressable>
        </View>
      </View>

      {/* Logout Button */}
      <Pressable
        onPress={handleLogout}
        style={({ pressed }) => [
          styles.logoutBtn,
          { 
            backgroundColor: pressed ? colors.error + '20' : 'transparent',
            opacity: pressed ? 0.7 : 1 
          }
        ]}
      >
        <Ionicons name="log-out-outline" size={20} color={colors.error} />
        <Text style={[Typography.styles.body, styles.logoutText, { color: colors.error }]}>Log Out</Text>
      </Pressable>

      <Text style={[Typography.styles.caption, { color: colors.textTertiary, textAlign: 'center', marginTop: Spacing.lg }]}>
        Version 1.0.0
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    borderTopWidth: 1,
  },
  themeToggleContainer: {
    marginBottom: Spacing.lg,
  },
  themeControls: {
    flexDirection: 'row',
    borderRadius: Radius.full,
    padding: 4,
    marginTop: Spacing.sm,
  },
  themeBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: Radius.full,
  },
  themeText: {
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 6,
  },
  activeShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: Radius.md,
  },
  logoutText: {
    fontWeight: '600',
    marginLeft: Spacing.sm,
  },
});
