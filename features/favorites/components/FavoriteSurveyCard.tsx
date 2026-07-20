import React, { useRef, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import Animated, { FadeInDown, useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Swipeable } from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius, Shadows, Typography } from '@/theme';
import { Survey } from '@/features/survey/types';
import { StatusBadge } from '@/features/history/components/StatusBadge';
import { PriorityBadge } from '@/features/history/components/PriorityBadge';
import * as Haptics from 'expo-haptics';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface FavoriteSurveyCardProps {
  item: Survey;
  index: number;
  isPinned?: boolean;
  onPress: (survey: Survey) => void;
  onRemove: (id: string, ref: React.RefObject<Swipeable | null>) => void;
  onLongPress: (survey: Survey) => void;
  onEdit?: (survey: Survey, ref: React.RefObject<Swipeable | null>) => void;
  onShare?: (survey: Survey, ref: React.RefObject<Swipeable | null>) => void;
}

export const FavoriteSurveyCard = React.memo(function FavoriteSurveyCard({
  item,
  index,
  isPinned,
  onPress,
  onRemove,
  onLongPress,
  onEdit,
  onShare,
}: FavoriteSurveyCardProps) {
  const { colors, isDark } = useTheme();
  const swipeableRef = useRef<Swipeable>(null);
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = useCallback(() => {
    scale.value = withSpring(0.97, { damping: 15, stiffness: 400 });
  }, []);

  const handlePressOut = useCallback(() => {
    scale.value = withSpring(1, { damping: 15, stiffness: 400 });
  }, []);

  const renderRightActions = useCallback(() => (
    <View style={styles.swipeActionsRightContainer}>
      <TouchableOpacity
        style={[styles.swipeAction, { backgroundColor: colors.error }]}
        onPress={() => onRemove(item.id, swipeableRef)}
      >
        <Ionicons name="trash-outline" size={24} color="#ffffff" />
        <Text style={styles.swipeLabel}>Remove</Text>
      </TouchableOpacity>
    </View>
  ), [item.id, onRemove, colors.error]);

  const renderLeftActions = useCallback(() => (
    <View style={styles.swipeActionsLeftContainer}>
      <TouchableOpacity
        style={[styles.swipeAction, { backgroundColor: colors.primary, marginRight: 8 }]}
        onPress={() => onEdit?.(item, swipeableRef)}
      >
        <Ionicons name="pencil" size={22} color="#ffffff" />
        <Text style={styles.swipeLabel}>Edit</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.swipeAction, { backgroundColor: colors.secondary }]}
        onPress={() => onShare?.(item, swipeableRef)}
      >
        <Ionicons name="share-outline" size={22} color="#ffffff" />
        <Text style={styles.swipeLabel}>Share</Text>
      </TouchableOpacity>
    </View>
  ), [item, onEdit, onShare, colors]);

  const formattedDate = new Date(item.updatedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  const coverImage = item.photos && item.photos.length > 0 ? item.photos[0].uri : null;

  return (
    <Animated.View entering={FadeInDown.delay(Math.min(index * 50, 300)).duration(400).springify().damping(16)}>
      <Swipeable
        ref={swipeableRef}
        renderLeftActions={renderLeftActions}
        renderRightActions={renderRightActions}
        onSwipeableWillOpen={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
        friction={2}
        leftThreshold={40}
        rightThreshold={40}
        overshootLeft={false}
        overshootRight={false}
      >
        <AnimatedTouchable
          activeOpacity={1}
          onPress={() => onPress(item)}
          onLongPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
            onLongPress(item);
          }}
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
              <View style={[styles.idPill, { backgroundColor: isPinned ? '#2563EB20' : '#F59E0B20', marginRight: 8 }]}>
                <Ionicons name={isPinned ? "pin" : "star"} size={12} color={isPinned ? '#2563EB' : '#D97706'} style={{ marginRight: 4 }} />
                <Text style={[styles.idText, { color: isPinned ? '#1D4ED8' : '#D97706' }]}>
                  {isPinned ? 'PINNED' : 'FAVORITE'}
                </Text>
              </View>
              <Text style={[Typography.styles.caption, { color: colors.textTertiary, fontVariant: ['tabular-nums'] }]}>
                {item.surveyNumber}
              </Text>
            </View>
            <View style={styles.badgeRow}>
              <StatusBadge status={item.status} />
              <View style={{ width: 6 }} />
              <PriorityBadge priority={item.priority} />
            </View>
          </View>

          {/* Cover Image */}
          {coverImage ? (
            <View style={styles.imageContainer}>
              <Image source={{ uri: coverImage }} style={styles.coverImage} resizeMode="cover" />
              <View style={styles.photoCountBadge}>
                <Ionicons name="images" size={12} color="#fff" style={{ marginRight: 4 }} />
                <Text style={styles.photoCountText}>{item.photos?.length || 0}</Text>
              </View>
            </View>
          ) : (
             <View style={[styles.imageContainer, { backgroundColor: isDark ? '#1E293B' : '#F8FAFC', justifyContent: 'center', alignItems: 'center' }]}>
                <Ionicons name="image-outline" size={32} color={colors.textTertiary} opacity={0.5} />
             </View>
          )}

          {/* Content Row */}
          <View style={styles.contentRow}>
            <Text style={[Typography.styles.heading, { color: colors.text, marginBottom: 4 }]} numberOfLines={1}>{item.siteName}</Text>
            <Text style={[Typography.styles.body, { color: colors.textSecondary, marginBottom: 8 }]} numberOfLines={1}>{item.clientName}</Text>
            {item.contact && (
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="person-outline" size={14} color={colors.textTertiary} style={{ marginRight: 4 }} />
                <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>{item.contact.name}</Text>
              </View>
            )}
          </View>

          {/* Footer Metadata Row */}
          <View style={[styles.bottomRow, { borderTopColor: isDark ? colors.border : '#F1F5F9' }]}>
            <View style={styles.metaGroup}>
              {item.location && (
                <View style={[styles.metaItem, { flexDirection: 'row', alignItems: 'center' }]}>
                  <Ionicons name="map-outline" size={14} color={colors.primary} />
                  {(item.location as import('@/features/location/types').LocationData).addressDetails?.city && (
                    <Text style={{ fontSize: 13, color: colors.textSecondary, marginLeft: 6, fontWeight: '500' }}>
                      {(item.location as import('@/features/location/types').LocationData).addressDetails?.city}
                    </Text>
                  )}
                </View>
              )}
            </View>
            <View style={styles.dateGroup}>
              <Ionicons name="time-outline" size={14} color={colors.textTertiary} style={{ marginRight: 4 }} />
              <Text style={[styles.dateText, { color: colors.textTertiary }]}>{formattedDate}</Text>
            </View>
          </View>
        </AnimatedTouchable>
      </Swipeable>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    borderWidth: 1,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    marginHorizontal: Spacing.lg,
    overflow: 'hidden',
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
  idPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  idText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageContainer: {
    height: 140,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: Spacing.md,
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  photoCountBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  photoCountText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '700',
  },
  contentRow: {
    marginBottom: Spacing.md,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    paddingTop: Spacing.md,
  },
  metaGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaItem: {
    marginRight: Spacing.md,
  },
  dateGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 12,
    fontWeight: '500',
  },
  swipeActionsLeftContainer: {
    flexDirection: 'row',
    marginLeft: Spacing.lg,
    marginBottom: Spacing.md,
  },
  swipeActionsRightContainer: {
    flexDirection: 'row',
    marginRight: Spacing.lg,
    marginBottom: Spacing.md,
  },
  swipeAction: {
    width: 72,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  swipeLabel: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 4,
  },
});
