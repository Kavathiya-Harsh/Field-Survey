import React, { useRef, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { FadeInDown, useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Swipeable } from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius, Shadows, Typography } from '@/theme';
import { Survey } from '@/features/survey/types';
import { StatusBadge } from './StatusBadge';
import { PriorityBadge } from './PriorityBadge';
import * as Haptics from 'expo-haptics';
import { useFavorites } from '@/features/favorites/hooks/useFavorites';
import AnimatedIcon from 'react-native-reanimated'; 
import { SurveyImagePreview } from './SurveyImagePreview';
import { MiniMapPreview } from './MiniMapPreview';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface SurveyHistoryCardProps {
  item: Survey;
  index: number;
  onPress: (survey: Survey) => void;
  onDelete: (id: string, ref: React.RefObject<Swipeable | null>) => void;
  onLongPress: (survey: Survey) => void;
}

export const SurveyHistoryCard = React.memo(function SurveyHistoryCard({
  item,
  index,
  onPress,
  onDelete,
  onLongPress,
}: SurveyHistoryCardProps) {
  const { colors, isDark } = useTheme();
  const swipeableRef = useRef<Swipeable>(null);
  const scale = useSharedValue(1);
  const { isFavorite, toggleFavorite } = useFavorites();
  const isFav = isFavorite(item.id);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = useCallback(() => {
    scale.value = withSpring(0.98, { damping: 15, stiffness: 400 });
  }, []);

  const handlePressOut = useCallback(() => {
    scale.value = withSpring(1, { damping: 15, stiffness: 400 });
  }, []);

  const renderRightActions = useCallback(() => (
    <View style={styles.swipeActionsContainer}>
      <TouchableOpacity
        style={[styles.swipeAction, { backgroundColor: colors.error }]}
        onPress={() => onDelete(item.id, swipeableRef)}
      >
        <Ionicons name="trash-outline" size={24} color="#ffffff" />
        <Text style={styles.swipeLabel}>Delete</Text>
      </TouchableOpacity>
    </View>
  ), [item.id, onDelete, colors.error]);

  const date = new Date(item.updatedAt);
  const formattedDate = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
  const formattedTime = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  return (
    <Animated.View entering={FadeInDown.delay(Math.min(index * 80, 400)).duration(400).springify().damping(16)}>
      <Swipeable
        ref={swipeableRef}
        renderRightActions={renderRightActions}
        onSwipeableOpen={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}
        friction={2}
        rightThreshold={40}
        overshootRight={false}
      >
        <AnimatedTouchable
          activeOpacity={1}
          onPress={() => onPress(item)}
          onLongPress={() => onLongPress(item)}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={[
            styles.card,
            {
              backgroundColor: isDark ? colors.surface : '#ffffff',
              borderColor: isDark ? colors.border : '#E2E8F0',
              ...Shadows.md,
            },
            animatedStyle,
          ]}
        >
          {/* Header Row */}
          <View style={styles.topRow}>
            <View style={styles.idWrapper}>
              <Text style={[Typography.styles.caption, { color: colors.textTertiary, fontVariant: ['tabular-nums'], marginRight: 8 }]}>
                {/* @ts-ignore */}
                {item.surveyNumber || `#${item.id.slice(0, 6)}`}
              </Text>
            </View>
            <View style={styles.badgeRow}>
              <TouchableOpacity 
                activeOpacity={0.7} 
                onPress={() => toggleFavorite(item.id)}
                style={{ marginRight: 8, padding: 4 }}
              >
                <Ionicons 
                  name={isFav ? "star" : "star-outline"} 
                  size={20} 
                  color={isFav ? "#F59E0B" : colors.textTertiary} 
                />
              </TouchableOpacity>
              <StatusBadge status={item.status} />
              <View style={{ width: 6 }} />
              <PriorityBadge priority={item.priority} />
            </View>
          </View>

          {/* Media Grid: Image on left, Map on right */}
          <View style={styles.mediaRow}>
            <View style={styles.mediaHalf}>
              <SurveyImagePreview photos={item.photos} height={110} />
            </View>
            <View style={styles.mediaSpacer} />
            <View style={styles.mediaHalf}>
              {item.location ? (
                <MiniMapPreview 
                  latitude={item.location.latitude} 
                  longitude={item.location.longitude} 
                  address={item.location.addressDetails?.city || item.location.addressDetails?.formattedAddress} 
                  height={110} 
                />
              ) : (
                <View style={[styles.emptyMap, { backgroundColor: isDark ? colors.background : '#F1F5F9', borderColor: colors.border }]}>
                  <Ionicons name="map-outline" size={24} color={colors.textTertiary} />
                  <Text style={[Typography.styles.caption, { color: colors.textTertiary, marginTop: 4 }]}>No location</Text>
                </View>
              )}
            </View>
          </View>

          {/* Content Row */}
          <View style={styles.contentRow}>
            <Text style={[Typography.styles.h3, { color: colors.text, marginBottom: 4 }]} numberOfLines={1}>{item.siteName}</Text>
            <View style={styles.clientRow}>
              <Ionicons name="business-outline" size={14} color={colors.textSecondary} style={{ marginRight: 4 }} />
              <Text style={[Typography.styles.body, { color: colors.textSecondary }]} numberOfLines={1}>{item.clientName}</Text>
            </View>
            {item.contact?.name && (
              <View style={[styles.clientRow, { marginTop: 2 }]}>
                <Ionicons name="person-outline" size={14} color={colors.textSecondary} style={{ marginRight: 4 }} />
                <Text style={[Typography.styles.body, { color: colors.textSecondary }]} numberOfLines={1}>{item.contact.name}</Text>
              </View>
            )}
          </View>

          {/* Footer Row */}
          <View style={[styles.bottomRow, { borderTopColor: isDark ? colors.border : '#F8FAFC' }]}>
            <View style={styles.dateGroup}>
              <Ionicons name="time-outline" size={14} color={colors.textTertiary} style={{ marginRight: 4 }} />
              <Text style={[styles.dateText, { color: colors.textTertiary }]}>Updated {formattedDate}</Text>
            </View>
            <View style={styles.actionBtn}>
              <Text style={[Typography.styles.caption, { color: colors.primary, fontWeight: '600' }]}>View Details</Text>
              <Ionicons name="chevron-forward" size={14} color={colors.primary} style={{ marginLeft: 2 }} />
            </View>
          </View>
        </AnimatedTouchable>
      </Swipeable>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.xl,
    borderWidth: 1,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    marginHorizontal: Spacing.lg,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  idWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mediaRow: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  mediaHalf: {
    flex: 1,
  },
  mediaSpacer: {
    width: Spacing.sm,
  },
  emptyMap: {
    flex: 1,
    borderRadius: Radius.md,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentRow: {
    marginBottom: Spacing.md,
  },
  clientRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    paddingTop: Spacing.md,
  },
  dateGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 12,
    fontWeight: '500',
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  swipeActionsContainer: {
    flexDirection: 'row',
    marginRight: Spacing.lg,
    marginBottom: Spacing.md,
  },
  swipeAction: {
    width: 80,
    borderRadius: Radius.xl,
    justifyContent: 'center',
    alignItems: 'center',
  },
  swipeLabel: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
});
