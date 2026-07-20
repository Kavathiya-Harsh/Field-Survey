import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { View, StyleSheet, Text, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useSurveyStore } from '@/store/survey.store';
import { FlashList } from '@shopify/flash-list';
import { Swipeable } from 'react-native-gesture-handler';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius } from '@/theme';
import { Survey } from '@/features/survey/types';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';

import { HistoryHeader } from '@/features/history/components/HistoryHeader';
import { HistorySearchBar } from '@/features/history/components/HistorySearchBar';
import { FilterChips, FilterValue } from '@/features/history/components/FilterChips';
import { SummaryCards } from '@/features/history/components/SummaryCards';
import { SurveyHistoryCard } from '@/features/history/components/SurveyHistoryCard';
import { ActionBottomSheet } from '@/features/history/components/ActionBottomSheet';
import { FloatingActionButton } from '@/features/history/components/FloatingActionButton';

// ── Timeline Grouping Helpers ──────────────────────────────────
type ListItem = { type: 'header'; title: string } | { type: 'survey'; survey: Survey };

function getDateLabel(timestamp: number): string {
  const now = new Date();
  const date = new Date(timestamp);
  const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return date.toLocaleDateString('en-US', { weekday: 'long' });
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

function groupSurveysByDate(surveys: Survey[]): ListItem[] {
  const sorted = [...surveys].sort((a, b) => b.createdAt - a.createdAt);
  const items: ListItem[] = [];
  let lastLabel = '';

  for (const survey of sorted) {
    const label = getDateLabel(survey.createdAt);
    if (label !== lastLabel) {
      items.push({ type: 'header', title: label });
      lastLabel = label;
    }
    items.push({ type: 'survey', survey });
  }
  return items;
}

// ── Main Screen ────────────────────────────────────────────────
export default function HistoryScreen() {
  const { colors, isDark } = useTheme();
  const router = useRouter();
  const { surveys, deleteSurvey } = useSurveyStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [bottomSheetSurvey, setBottomSheetSurvey] = useState<Survey | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  // Filter + Search
  const filteredSurveys = useMemo(() => {
    let result = surveys;

    // Status / Priority Filter
    if (activeFilter === 'completed') result = result.filter(s => s.status === 'completed');
    else if (activeFilter === 'pending') result = result.filter(s => s.status === 'pending');
    else if (activeFilter === 'high') result = result.filter(s => s.priority === 'high');
    else if (activeFilter === 'medium') result = result.filter(s => s.priority === 'medium');
    else if (activeFilter === 'low') result = result.filter(s => s.priority === 'low');

    // Text Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(s =>
        s.id.toLowerCase().includes(q) ||
        s.siteName.toLowerCase().includes(q) ||
        s.clientName.toLowerCase().includes(q)
      );
    }
    return result;
  }, [surveys, searchQuery, activeFilter]);

  // Timeline grouped data
  const listData = useMemo(() => groupSurveysByDate(filteredSurveys), [filteredSurveys]);

  const handleSurveyPress = useCallback((survey: Survey) => {
    router.push(`/survey/details?id=${survey.id}`);
  }, [router]);

  const handleEdit = useCallback((survey: Survey) => {
    router.push(`/survey/edit?id=${survey.id}`);
  }, [router]);

  const handleDelete = useCallback((id: string, swipeableRef?: React.RefObject<Swipeable | null>) => {
    Alert.alert('Delete Survey', 'Are you sure you want to permanently delete this survey?', [
      { text: 'Cancel', style: 'cancel', onPress: () => swipeableRef?.current?.close() },
      { text: 'Delete', style: 'destructive', onPress: () => deleteSurvey(id) },
    ]);
  }, [deleteSurvey]);

  const handleDeleteFromSheet = useCallback((id: string) => {
    handleDelete(id);
  }, [handleDelete]);

  const handleLongPress = useCallback((survey: Survey) => {
    setBottomSheetSurvey(survey);
  }, []);

  const handleSearchClear = useCallback(() => setSearchQuery(''), []);

  const renderItem = useCallback(({ item }: { item: ListItem }) => {
    if (item.type === 'header') {
      return (
        <View style={styles.dateHeader}>
          <View style={[styles.dateDot, { backgroundColor: colors.primary }]} />
          <Text style={[styles.dateLabel, { color: colors.textSecondary }]}>{item.title}</Text>
          <View style={[styles.dateLine, { backgroundColor: colors.border }]} />
        </View>
      );
    }
    return (
      <SurveyHistoryCard
        item={item.survey}
        index={0}
        onPress={handleSurveyPress}
        onDelete={handleDelete}
        onLongPress={handleLongPress}
      />
    );
  }, [colors, handleSurveyPress, handleDelete, handleLongPress]);

  const keyExtractor = useCallback((item: ListItem, index: number) => {
    if (item.type === 'header') return `header-${item.title}-${index}`;
    return item.survey.id;
  }, []);

  const getItemType = useCallback((item: ListItem) => item.type, []);

  const ListHeaderComponent = useMemo(() => (
    <>
      <HistoryHeader totalSurveys={surveys.length} />
      <HistorySearchBar value={searchQuery} onChangeText={setSearchQuery} onClear={handleSearchClear} />
      <FilterChips activeFilter={activeFilter} onFilterChange={setActiveFilter} />
      <SummaryCards surveys={surveys} />
    </>
  ), [surveys, searchQuery, activeFilter, handleSearchClear]);

  const ListEmptyComponent = useMemo(() => (
    <EmptyState
      icon="document-text-outline"
      title="No Surveys Found"
      description={searchQuery || activeFilter !== 'all' ? "No surveys match your current filters." : "You haven't completed any surveys yet."}
      actionLabel={surveys.length === 0 ? "Create First Survey" : "Clear Filters"}
      onAction={() => {
        if (surveys.length === 0) {
          router.push('/survey/create');
        } else {
          setSearchQuery('');
          setActiveFilter('all');
        }
      }}
    />
  ), [searchQuery, activeFilter, surveys.length, router]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      {isLoading ? (
        <View style={styles.skeletonContainer}>
          <Skeleton height={80} style={[styles.skeleton, { borderRadius: Radius.lg }]} />
          <Skeleton height={48} style={[styles.skeleton, { borderRadius: Radius.button }]} />
          <Skeleton height={36} style={[styles.skeleton, { borderRadius: Radius.full, width: '60%' }]} />
          <Skeleton height={240} style={[styles.skeleton, { borderRadius: Radius.card }]} />
          <Skeleton height={240} style={[styles.skeleton, { borderRadius: Radius.card }]} />
          <Skeleton height={240} style={[styles.skeleton, { borderRadius: Radius.card }]} />
        </View>
      ) : (
        <FlashList
          data={listData}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          getItemType={getItemType}
          ListHeaderComponent={ListHeaderComponent}
          ListEmptyComponent={ListEmptyComponent}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      <FloatingActionButton onPress={() => router.push('/survey/create')} />

      <ActionBottomSheet
        visible={!!bottomSheetSurvey}
        survey={bottomSheetSurvey}
        onClose={() => setBottomSheetSurvey(null)}
        onView={handleSurveyPress}
        onEdit={handleEdit}
        onDelete={handleDeleteFromSheet}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 140,
  },
  dateHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  dateDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: Spacing.sm,
  },
  dateLabel: {
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginRight: Spacing.md,
  },
  dateLine: {
    flex: 1,
    height: 1,
  },
  skeletonContainer: {
    padding: Spacing.lg,
  },
  skeleton: {
    marginBottom: Spacing.md,
  },
});
