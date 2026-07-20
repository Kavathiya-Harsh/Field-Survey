import React from 'react';
import { View, StyleSheet, Text, ScrollView, Pressable, Image } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { Star, ChevronRight, Clock } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';
import { useFavoritesStore } from '@/features/favorites/store/favorites.store';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const FavoriteSurveySection = () => {
  const { colors, isDark } = useTheme();
  const router = useRouter();
  const favorites = useFavoritesStore((state) => state.favoriteSurveys) || [];

  if (favorites.length === 0) return null;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[Typography.styles.h3, { color: colors.text, marginHorizontal: Spacing.lg }]}>
          Favorite Surveys
        </Text>
        <Pressable onPress={() => router.push('/(drawer)/favorites')} style={styles.viewAllBtn}>
          <Text style={[Typography.styles.caption, { color: colors.primary, marginRight: 2 }]}>View All</Text>
          <ChevronRight size={14} color={colors.primary} />
        </Pressable>
      </View>
      
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {favorites.slice(0, 5).map((survey, index) => (
          <AnimatedPressable
            key={survey.id}
            entering={FadeInRight.delay(index * 100).springify()}
            style={[styles.card, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm }]}
            onPress={() => router.push(`/(drawer)/survey/${survey.id}`)}
          >
            {survey.photos && survey.photos.length > 0 ? (
              <Image source={{ uri: survey.photos[0].uri }} style={styles.thumbnail} />
            ) : (
              <View style={[styles.placeholderThumbnail, { backgroundColor: colors.border }]}>
                <Star size={24} color={colors.textSecondary} />
              </View>
            )}
            <View style={styles.cardContent}>
              <Text style={[Typography.styles.body, { color: colors.text, fontWeight: '600' }]} numberOfLines={1}>
                {survey.siteName || survey.surveyNumber}
              </Text>
              <Text style={[Typography.styles.caption, { color: colors.textSecondary }]} numberOfLines={1}>
                {survey.clientName || 'No Client'}
              </Text>
              <View style={styles.statusRow}>
                <Clock size={12} color={colors.textTertiary} style={{ marginRight: 4 }} />
                <Text style={[Typography.styles.caption, { color: colors.textTertiary, fontSize: 10 }]}>
                  {new Date(survey.createdAt || Date.now()).toLocaleDateString()}
                </Text>
              </View>
            </View>
          </AnimatedPressable>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: Spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
    paddingRight: Spacing.lg,
  },
  viewAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scrollContent: {
    paddingLeft: Spacing.lg,
    paddingRight: Spacing.md, // lg - gap
  },
  card: {
    width: 200,
    marginRight: Spacing.md,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
    overflow: 'hidden',
  },
  thumbnail: {
    width: '100%',
    height: 100,
  },
  placeholderThumbnail: {
    width: '100%',
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContent: {
    padding: Spacing.md,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xs,
  }
});
