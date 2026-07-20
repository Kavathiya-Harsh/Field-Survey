import React from 'react';
import { View } from 'react-native';
import { Tabs, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Shadows } from '@/theme';
import { Header } from '@/components/ui/Header';
import { useFavorites } from '@/features/favorites/hooks/useFavorites';

export default function TabsLayout() {
  const { colors, isDark } = useTheme();
  const router = useRouter();
  const { favoriteCount } = useFavorites();

  return (
    <Tabs
      screenOptions={({ navigation }) => ({
        headerShown: true,
        header: ({ options }) => (
          <Header
            title={options.title || ''}
            elevated
            leftElement={
              <Ionicons
                name="menu"
                size={28}
                color={colors.text}
                onPress={() => (navigation as any).toggleDrawer()}
              />
            }
          />
        ),
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarShowLabel: true,
        tabBarStyle: {
          position: 'absolute',
          bottom: 24,
          left: 24,
          right: 24,
          backgroundColor: isDark ? colors.surface : '#ffffff',
          borderRadius: 36,
          height: 72,
          borderTopWidth: 0,
          ...Shadows.lg,
          elevation: 12,
          paddingBottom: 12,
          paddingTop: 12,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
          marginTop: 4,
        },
        tabBarItemStyle: {
          borderRadius: 36,
        }
      })}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? 'grid' : 'grid-outline'} size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            router.push('/favorites');
          },
        }}
        options={{
          title: 'Favorites',
          tabBarBadge: favoriteCount > 0 ? favoriteCount : undefined,
          tabBarBadgeStyle: { backgroundColor: colors.primary, color: '#ffffff', fontSize: 10 },
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? 'star' : 'star-outline'} size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="survey"
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            router.push('/survey/create');
          },
        }}
        options={{
          title: 'New',
          tabBarIcon: ({ size }) => (
            <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
              <View style={{
                position: 'absolute',
                backgroundColor: colors.primary,
                width: 48,
                height: 48,
                borderRadius: 24,
                alignItems: 'center',
                justifyContent: 'center',
                shadowColor: colors.primary,
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 6,
                elevation: 4,
              }}>
                <Ionicons name="add" size={32} color="#ffffff" />
              </View>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: 'History',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? 'time' : 'time-outline'} size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? 'person' : 'person-outline'} size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
