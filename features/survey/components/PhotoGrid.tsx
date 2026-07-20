import React, { useCallback } from 'react';
import { View, StyleSheet, TouchableOpacity, Dimensions, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius } from '@/theme';
import { PhotoData } from '@/features/survey/types';
import { PhotoCard } from './PhotoCard';

const MAX_PHOTOS = 10;
const GRID_GAP = Spacing.sm;
const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_SIZE = (SCREEN_WIDTH - Spacing.lg * 2 - Spacing.lg * 2 - GRID_GAP) / 2; // Account for card padding and screen margin

interface PhotoGridProps {
  photos: PhotoData[];
  onPhotoPress: (photo: PhotoData) => void;
  onDeletePhoto: (photoId: string) => void;
  onAddMore: () => void;
}

export const PhotoGrid = React.memo(function PhotoGrid({ photos, onPhotoPress, onDeletePhoto, onAddMore }: PhotoGridProps) {
  const { colors, isDark } = useTheme();
  const canAddMore = photos.length < MAX_PHOTOS;

  return (
    <View style={styles.grid}>
      {photos.map((photo, index) => (
        <View key={photo.id} style={[styles.cell, { width: CARD_SIZE, height: CARD_SIZE }]}>
          <PhotoCard
            photo={photo}
            index={index}
            onPress={onPhotoPress}
            onDelete={onDeletePhoto}
          />
        </View>
      ))}

      {canAddMore && (
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onAddMore}
          style={[
            styles.addCell,
            {
              width: CARD_SIZE,
              height: CARD_SIZE,
              borderColor: colors.border,
              backgroundColor: isDark ? colors.surface : '#F8FAFC',
            },
          ]}
        >
          <Ionicons name="add-circle-outline" size={32} color={colors.primary} />
          <Text style={[styles.addText, { color: colors.textSecondary }]}>Add Photo</Text>
          <Text style={[styles.countText, { color: colors.textTertiary }]}>
            {photos.length}/{MAX_PHOTOS}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: GRID_GAP,
  },
  cell: {
    borderRadius: Radius.md,
    overflow: 'hidden',
  },
  addCell: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addText: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: Spacing.xs,
  },
  countText: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: 2,
  },
});
