import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius } from '@/theme';
import { PhotoData } from '@/features/survey/types';

import { EmptyPhotoState } from './EmptyPhotoState';
import { PhotoGrid } from './PhotoGrid';
import { PhotoPreview } from './PhotoPreview';
import { CameraCapture } from './CameraCapture';
import { usePhotos } from '../hooks/usePhotos';

interface PhotoSectionProps {
  photos: PhotoData[];
  onPhotosChange: (photos: PhotoData[]) => void;
}

export function PhotoSection({ photos: externalPhotos, onPhotosChange }: PhotoSectionProps) {
  const { colors, isDark } = useTheme();
  const {
    photos,
    setPhotos,
    showCamera,
    removePhoto,
    openCamera,
    closeCamera,
    handleCameraCapture,
    openGallery,
  } = usePhotos(externalPhotos);

  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [showAddOptions, setShowAddOptions] = useState(false);

  // Sync external state when photos change
  const syncAndUpdate = useCallback((updatedPhotos: PhotoData[] | undefined) => {
    if (updatedPhotos) {
      onPhotosChange(updatedPhotos);
    }
  }, [onPhotosChange]);

  const handleCameraCaptureAndSync = useCallback((uri: string) => {
    const updated = handleCameraCapture(uri);
    syncAndUpdate(updated);
  }, [handleCameraCapture, syncAndUpdate]);

  const handleGalleryAndSync = useCallback(async () => {
    setShowAddOptions(false);
    const updated = await openGallery();
    syncAndUpdate(updated);
  }, [openGallery, syncAndUpdate]);

  const handleDeleteAndSync = useCallback((photoId: string) => {
    const updated = removePhoto(photoId);
    syncAndUpdate(updated);
  }, [removePhoto, syncAndUpdate]);

  const handlePhotoPress = useCallback((photo: PhotoData) => {
    const idx = photos.findIndex(p => p.id === photo.id);
    setPreviewIndex(idx >= 0 ? idx : 0);
    setPreviewVisible(true);
  }, [photos]);

  const handleOpenCameraFromOptions = useCallback(() => {
    setShowAddOptions(false);
    openCamera();
  }, [openCamera]);

  const hasPhotos = photos.length > 0;

  return (
    <Animated.View entering={FadeInUp.duration(400).delay(300)}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Survey Photos</Text>
          {hasPhotos && (
            <Text style={[styles.photoCount, { color: colors.textTertiary }]}>
              {photos.length} photo{photos.length !== 1 ? 's' : ''} attached
            </Text>
          )}
        </View>
        {hasPhotos && (
          <View style={styles.actionBtns}>
            <TouchableOpacity
              style={[styles.smallBtn, { backgroundColor: colors.primary + '12' }]}
              onPress={() => {
                setShowAddOptions(false);
                openCamera();
              }}
            >
              <Ionicons name="camera" size={18} color={colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.smallBtn, { backgroundColor: colors.primary + '12' }]}
              onPress={handleGalleryAndSync}
            >
              <Ionicons name="images" size={18} color={colors.primary} />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={[styles.card, { borderColor: colors.border, backgroundColor: isDark ? colors.surface : '#ffffff' }]}>
        {hasPhotos ? (
          <PhotoGrid
            photos={photos}
            onPhotoPress={handlePhotoPress}
            onDeletePhoto={handleDeleteAndSync}
            onAddMore={() => setShowAddOptions(true)}
          />
        ) : (
          <EmptyPhotoState
            onCamera={() => openCamera()}
            onGallery={handleGalleryAndSync}
          />
        )}
      </View>

      {/* Add More Options Popup */}
      {showAddOptions && (
        <View style={[styles.addOptionsOverlay, { backgroundColor: isDark ? colors.surface : '#ffffff', borderColor: colors.border }]}>
          <TouchableOpacity style={styles.addOption} onPress={handleOpenCameraFromOptions}>
            <Ionicons name="camera" size={20} color={colors.primary} />
            <Text style={[styles.addOptionText, { color: colors.text }]}>Take Photo</Text>
          </TouchableOpacity>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <TouchableOpacity style={styles.addOption} onPress={handleGalleryAndSync}>
            <Ionicons name="images" size={20} color={colors.primary} />
            <Text style={[styles.addOptionText, { color: colors.text }]}>Choose from Gallery</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Camera Overlay */}
      <CameraCapture
        visible={showCamera}
        onCapture={handleCameraCaptureAndSync}
        onClose={closeCamera}
      />

      {/* Photo Preview */}
      <PhotoPreview
        visible={previewVisible}
        photos={photos}
        initialIndex={previewIndex}
        onClose={() => setPreviewVisible(false)}
        onDelete={(id) => {
          handleDeleteAndSync(id);
          if (photos.length <= 1) setPreviewVisible(false);
        }}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  sectionTitle: {
    ...Typography.styles.label,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginLeft: Spacing.xs,
  },
  photoCount: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 2,
    marginLeft: Spacing.xs,
  },
  actionBtns: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  smallBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    borderWidth: 1,
    borderRadius: Radius.card,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  addOptionsOverlay: {
    borderWidth: 1,
    borderRadius: Radius.md,
    marginTop: -Spacing.lg,
    marginBottom: Spacing.xl,
    overflow: 'hidden',
  },
  addOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  addOptionText: {
    fontSize: 15,
    fontWeight: '500',
  },
  divider: {
    height: 1,
  },
});
