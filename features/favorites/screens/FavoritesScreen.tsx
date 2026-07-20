import React, { useState, useMemo, useCallback } from 'react';
import { View, StyleSheet, FlatList, KeyboardAvoidingView, Platform, Text, ToastAndroid, Alert } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useRouter, useNavigation } from 'expo-router';
import { DrawerActions } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Spacing } from '@/theme';

import { useFavorites } from '../hooks/useFavorites';
import { FavoriteSurveyCard } from '../components/FavoriteSurveyCard';
import { EmptyFavorites } from '../components/EmptyFavorites';
import { FavoritesHeader } from '../components/FavoritesHeader';
import { FavoriteStats } from '../components/FavoriteStats';
import { FavoriteSearch } from '../components/FavoriteSearch';
import { FavoriteFilterChips } from '../components/FavoriteFilterChips';
import { Survey } from '@/features/survey/types';
import * as Haptics from 'expo-haptics';

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);
const FILTERS = ['All', 'Pinned', 'Completed', 'Pending', 'High Priority', 'Has Photos'];

export default function FavoritesScreen() {
  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const navigation = useNavigation();

  const { favoriteSurveys, stats, favoriteCount, removeFavorite, togglePin, isPinned } = useFavorites();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredSurveys = useMemo(() => {
    let result = favoriteSurveys;

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (s) =>
          s.siteName?.toLowerCase().includes(q) ||
          s.clientName?.toLowerCase().includes(q) ||
          s.surveyNumber?.toLowerCase().includes(q)
      );
    }

    // Filter
    switch (activeFilter) {
      case 'Pinned':
        result = result.filter((s) => isPinned(s.id));
        break;
      case 'Completed':
        result = result.filter((s) => s.status === 'completed');
        break;
      case 'Pending':
        result = result.filter((s) => s.status === 'pending');
        break;
      case 'High Priority':
        result = result.filter((s) => s.priority === 'high');
        break;
      case 'Has Photos':
        result = result.filter((s) => s.photos && s.photos.length > 0);
        break;
      default:
        break;
    }

    return result;
  }, [favoriteSurveys, searchQuery, activeFilter, isPinned]);

  const handleOpenSurvey = useCallback((survey: Survey) => {
    router.push(`/survey/details?id=${survey.id}`);
  }, [router]);

  const handleRemove = useCallback((id: string, ref: any) => {
    ref.current?.close();
    removeFavorite(id);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    if (Platform.OS === 'android') {
      ToastAndroid.show('Removed from favorites', ToastAndroid.SHORT);
    }
  }, [removeFavorite]);

  const handleEdit = useCallback((survey: Survey, ref: any) => {
    ref.current?.close();
    router.push(`/survey/edit?id=${survey.id}`);
  }, [router]);

  const handleShare = useCallback((survey: Survey, ref: any) => {
    ref.current?.close();
    Alert.alert('Share', `Sharing ${survey.surveyNumber}`);
  }, []);

  const handleLongPress = useCallback((survey: Survey) => {
    // Basic bottom sheet action or alert for now
    Alert.alert(
      'Quick Actions',
      survey.siteName,
      [
        { text: isPinned(survey.id) ? 'Unpin' : 'Pin', onPress: () => togglePin(survey.id) },
        { text: 'Edit', onPress: () => handleEdit(survey, { current: { close: () => {} } }) },
        { text: 'Remove', onPress: () => handleRemove(survey.id, { current: { close: () => {} } }), style: 'destructive' },
        { text: 'Cancel', style: 'cancel' }
      ],
      { cancelable: true }
    );
  }, [isPinned, togglePin, handleEdit, handleRemove]);

  const ListHeaderComponent = useCallback(() => (
    <View style={styles.listHeader}>
      <FavoritesHeader totalCount={favoriteCount} onRefresh={() => {}} />
      {favoriteCount > 0 && (
        <Animated.View entering={FadeInDown.delay(100).duration(400).springify()}>
          <FavoriteStats stats={stats} />
          <FavoriteSearch value={searchQuery} onChangeText={setSearchQuery} />
          <FavoriteFilterChips filters={FILTERS} activeFilter={activeFilter} onSelectFilter={setActiveFilter} />
        </Animated.View>
      )}
    </View>
  ), [favoriteCount, stats, searchQuery, activeFilter]);

  return (
    <KeyboardAvoidingView style={[styles.container, { backgroundColor: colors.background }]} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      
      <AnimatedFlatList
        data={filteredSurveys}
        keyExtractor={(item: any) => item.id}
        contentContainerStyle={{ paddingBottom: insets.bottom + 100, paddingTop: Spacing.md }}
        ListHeaderComponent={ListHeaderComponent}
        ListEmptyComponent={<EmptyFavorites />}
        renderItem={({ item, index }: any) => (
          <FavoriteSurveyCard
            item={item}
            index={index}
            isPinned={isPinned(item.id)}
            onPress={handleOpenSurvey}
            onRemove={handleRemove}
            onLongPress={handleLongPress}
            onEdit={handleEdit}
            onShare={handleShare}
          />
        )}
        showsVerticalScrollIndicator={false}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  listHeader: {
    paddingBottom: Spacing.md,
  },
});
