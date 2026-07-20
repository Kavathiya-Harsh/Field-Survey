import React, { useMemo } from 'react';
import { View, StyleSheet, ScrollView, Text, TouchableOpacity } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius, Typography, Shadows } from '@/theme';
import { Ionicons } from '@expo/vector-icons';
import { useSurveyStore } from '@/store/survey.store';
import { useFavorites } from '@/features/favorites/hooks/useFavorites';
import { Survey } from '@/features/survey/types';

interface FavoriteSurveysWidgetProps {
  delay?: number;
}

export const FavoriteSurveysWidget: React.FC<FavoriteSurveysWidgetProps> = ({ delay = 300 }) => {
  const { colors, isDark } = useTheme();
  const router = useRouter();
  
  const { favoriteSurveys } = useFavorites();

  const recentFavorites = useMemo(() => {
    return favoriteSurveys.slice(0, 5);
  }, [favoriteSurveys]);

  if (recentFavorites.length === 0) return null;

  return (
    <Animated.View entering={FadeInDown.delay(delay).duration(400).springify()} style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Ionicons name="star" size={20} color="#F59E0B" style={{ marginRight: 6 }} />
          <Text style={[Typography.styles.h3, { color: colors.text }]}>Favorites</Text>
        </View>
        <TouchableOpacity onPress={() => router.push('/(drawer)/(tabs)/favorites')} activeOpacity={0.6}>
          <Text style={[Typography.styles.body, { color: colors.primary, fontWeight: '600' }]}>View All</Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        snapToInterval={280 + Spacing.md}
        decelerationRate="fast"
      >
        {recentFavorites.map((survey, index) => (
          <TouchableOpacity
            key={survey.id}
            activeOpacity={0.9}
            onPress={() => router.push(`/survey/details?id=${survey.id}`)}
            style={[
              styles.card, 
              { 
                backgroundColor: isDark ? colors.surface : '#ffffff',
                borderColor: isDark ? colors.border : '#F1F5F9',
                ...Shadows.sm
              }
            ]}
          >
            <View style={styles.cardHeader}>
              <View style={[styles.statusIndicator, { backgroundColor: survey.status === 'completed' ? colors.success : colors.warning }]} />
              <Text style={[Typography.styles.caption, { color: colors.textTertiary }]} numberOfLines={1}>
                {new Date(survey.createdAt).toLocaleDateString()}
              </Text>
            </View>
            <Text style={[Typography.styles.heading, { color: colors.text, marginTop: Spacing.sm }]} numberOfLines={1}>
              {survey.siteName}
            </Text>
            <Text style={[Typography.styles.body, { color: colors.textSecondary, marginTop: 2 }]} numberOfLines={1}>
              {survey.clientName}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingRight: Spacing.xl,
  },
  card: {
    width: 280,
    padding: Spacing.lg,
    borderRadius: Radius.card,
    borderWidth: 1,
    marginRight: Spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
  }
});
