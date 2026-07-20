import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Star } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing } from '@/theme';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'expo-router';

export const EmptyFavorites = () => {
  const { colors } = useTheme();
  const router = useRouter();

  return (
    <Animated.View entering={FadeInDown.duration(500).springify()} style={styles.container}>
      <View style={[styles.iconContainer, { backgroundColor: colors.primary + '10' }]}>
        <Star size={48} color={colors.primary} />
      </View>
      <Text style={[Typography.styles.h2, { color: colors.text, marginTop: Spacing.xl, textAlign: 'center' }]}>
        No Favorite Surveys Yet
      </Text>
      <Text style={[Typography.styles.body, { color: colors.textSecondary, marginTop: Spacing.sm, textAlign: 'center', marginBottom: Spacing.xxl }]}>
        Mark important surveys with the star icon for quick access to your most critical projects.
      </Text>
      <Button 
        title="Browse Surveys" 
        onPress={() => router.push('/history')}
        fullWidth
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xxxl,
    marginTop: Spacing.xxxl * 2,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
