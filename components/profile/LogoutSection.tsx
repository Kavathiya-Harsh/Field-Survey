import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Spacing } from '@/theme';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';

export function LogoutSection() {
  const { colors } = useTheme();
  const { signOut } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = () => {
    Alert.alert(
      "Sign Out",
      "Are you sure you want to securely sign out of your account?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Sign Out", 
          style: "destructive",
          onPress: async () => {
            setIsLoggingOut(true);
            // Simulate a brief delay for animation/UX
            setTimeout(() => {
              signOut();
            }, 600);
          }
        }
      ]
    );
  };

  return (
    <Animated.View entering={FadeInDown.delay(800).duration(500)} style={styles.container}>
      <Button
        title={isLoggingOut ? "Signing out..." : "Sign Out"}
        variant="danger"
        fullWidth
        loading={isLoggingOut}
        onPress={handleLogout}
        leftIcon={!isLoggingOut ? <Ionicons name="log-out-outline" size={24} color="#ffffff" /> : undefined}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xxxl * 2, // Extra padding for the bottom tabs
    alignItems: 'center',
  },
});
