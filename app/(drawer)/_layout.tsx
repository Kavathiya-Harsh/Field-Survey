import React from 'react';
import { Drawer } from 'expo-router/drawer';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Header } from '@/components/ui/Header';
import { CustomDrawerContent } from '@/components/ui/CustomDrawerContent';

export default function DrawerLayout() {
  const { colors } = useTheme();

  return (
    <Drawer
      screenOptions={({ navigation }) => ({
        header: ({ options }) => (
          <Header
            title={options.title || ''}
            elevated
            leftElement={
              <Ionicons
                name="menu"
                size={28}
                color={colors.text}
                onPress={() => navigation.toggleDrawer()}
              />
            }
          />
        ),
        drawerActiveBackgroundColor: colors.primaryLight + '20',
        drawerActiveTintColor: colors.primary,
        drawerInactiveTintColor: colors.textSecondary,
        drawerStyle: {
          backgroundColor: 'transparent',
          width: 320,
        },
      })}
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{
          title: 'Dashboard',
          headerShown: false,
          drawerIcon: ({ color, size }) => <Ionicons name="grid-outline" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="settings"
        options={{
          title: 'Settings',
          headerShown: false,
          drawerIcon: ({ color, size }) => <Ionicons name="settings-outline" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="profile"
        options={{
          title: 'Profile',
          headerShown: false,
        }}
      />
      <Drawer.Screen
        name="edit-profile"
        options={{
          title: 'Edit Profile',
          headerShown: false,
          drawerItemStyle: { display: 'none' },
        }}
      />
      <Drawer.Screen
        name="favorites"
        options={{ title: 'Favorites', headerShown: false }}
      />
      <Drawer.Screen
        name="saved-locations"
        options={{ title: 'Saved Locations', headerShown: false }}
      />
      <Drawer.Screen
        name="export"
        options={{ title: 'Export Data', headerShown: false }}
      />
      <Drawer.Screen
        name="help"
        options={{ title: 'Help & Support', headerShown: false }}
      />
    </Drawer>
  );
}
