import React from 'react';
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import { DrawerContentComponentProps } from '@react-navigation/drawer';
import { useRouter, usePathname } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing } from '@/theme';

import { DrawerHeader } from './DrawerHeader';
import { DrawerItem } from './DrawerItem';
import { DrawerFooter } from './DrawerFooter';
import { useFavorites } from '@/features/favorites/hooks/useFavorites';

export function CustomDrawerContent(props: DrawerContentComponentProps) {
  const { colors } = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const { favoriteCount } = useFavorites();

  const navigateTo = (route: string) => {
    if (route === '/survey/create') {
      router.push('/survey/create');
    } else {
      router.push(route as any);
    }
  };

  const checkIsActive = (route: string) => {
    if (route === '/') {
      return pathname === '/' || pathname === '/(tabs)' || pathname === '/(drawer)/(tabs)';
    }
    if (route === '/history') {
      return pathname.includes('history');
    }
    return pathname.includes(route);
  };

  const renderSectionHeader = (title: string) => (
    <Text style={[styles.sectionHeader, { color: colors.textTertiary }]}>{title}</Text>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <DrawerHeader />
      
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.menuSection}>
          {renderSectionHeader('MAIN')}
          <DrawerItem label="Dashboard" iconName="grid-outline" isActive={checkIsActive('/')} onPress={() => navigateTo('/')} />
          <DrawerItem label="New Survey" iconName="add-circle-outline" isActive={checkIsActive('/survey/create')} onPress={() => navigateTo('/survey/create')} />
          <DrawerItem label="Survey History" iconName="time-outline" isActive={checkIsActive('/history')} onPress={() => navigateTo('/history')} />
        </View>

        <View style={styles.menuSection}>
          {renderSectionHeader('PREFERENCES')}
          <DrawerItem label="Profile" iconName="person-outline" isActive={checkIsActive('/profile')} onPress={() => navigateTo('/profile')} />
          <DrawerItem label="Settings" iconName="settings-outline" isActive={checkIsActive('/settings')} onPress={() => navigateTo('/settings')} />
        </View>

        <View style={styles.menuSection}>
          {renderSectionHeader('TOOLS & SUPPORT')}
          <DrawerItem label="Favorites" iconName={checkIsActive('/favorites') ? "star" : "star-outline"} isActive={checkIsActive('/favorites')} onPress={() => navigateTo('/favorites')} badge={favoriteCount} />
          <DrawerItem label="Saved Locations" iconName="bookmark-outline" isActive={checkIsActive('/saved-locations')} onPress={() => navigateTo('/saved-locations')} />
          <DrawerItem label="Export Data" iconName="download-outline" isActive={checkIsActive('/export')} onPress={() => navigateTo('/export')} />
          <DrawerItem label="Help & Support" iconName="help-circle-outline" isActive={checkIsActive('/help')} onPress={() => navigateTo('/help')} />
        </View>
      </ScrollView>

      <View style={[styles.footerContainer, { borderTopColor: colors.border }]}>
        <DrawerFooter />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xxxl,
  },
  menuSection: {
    marginBottom: Spacing.md,
  },
  sectionHeader: {
    ...Typography.styles.label,
    fontSize: 11,
    letterSpacing: 1.2,
    marginLeft: Spacing.xl,
    marginBottom: Spacing.sm,
    marginTop: Spacing.sm,
  },
  footerContainer: {
    borderTopWidth: 1,
    paddingTop: Spacing.xs,
  }
});
