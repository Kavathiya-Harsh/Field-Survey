import React, { useState, useCallback } from 'react';
import { View, StyleSheet, Image, Modal, TouchableOpacity, Text, Dimensions, FlatList, StatusBar } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Spacing, Radius } from '@/theme';
import { PhotoData } from '@/features/survey/types';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface PhotoPreviewProps {
  visible: boolean;
  photos: PhotoData[];
  initialIndex: number;
  onClose: () => void;
  onDelete: (photoId: string) => void;
}

export function PhotoPreview({ visible, photos, initialIndex, onClose, onDelete }: PhotoPreviewProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const handleScroll = useCallback((event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / SCREEN_WIDTH);
    setCurrentIndex(index);
  }, []);

  const handleDelete = useCallback(() => {
    const photo = photos[currentIndex];
    if (photo) {
      onDelete(photo.id);
      if (photos.length <= 1) {
        onClose();
      }
    }
  }, [currentIndex, photos, onDelete, onClose]);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />

        {/* Image Gallery */}
        <FlatList
          data={photos}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          initialScrollIndex={initialIndex}
          getItemLayout={(_, index) => ({ length: SCREEN_WIDTH, offset: SCREEN_WIDTH * index, index })}
          onMomentumScrollEnd={handleScroll}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.imageContainer}>
              <Image source={{ uri: item.uri }} style={styles.image} resizeMode="contain" />
            </View>
          )}
        />

        {/* Top Bar */}
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.topBtn} onPress={onClose}>
            <Ionicons name="close" size={28} color="#ffffff" />
          </TouchableOpacity>
          <Text style={styles.counter}>{currentIndex + 1} / {photos.length}</Text>
          <TouchableOpacity style={styles.topBtn} onPress={handleDelete}>
            <Ionicons name="trash-outline" size={24} color="#EF4444" />
          </TouchableOpacity>
        </View>

        {/* Bottom Metadata */}
        {photos[currentIndex] && (
          <View style={styles.bottomBar}>
            <Text style={styles.metaText}>
              {new Date(photos[currentIndex].capturedAt).toLocaleString('en-US', {
                month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
              })}
            </Text>
            {photos[currentIndex].location && (
              <View style={styles.metaRow}>
                <Ionicons name="location" size={12} color="#94A3B8" />
                <Text style={[styles.metaText, { marginLeft: 4 }]}>
                  {photos[currentIndex].location!.address || 
                    `${photos[currentIndex].location!.latitude.toFixed(4)}, ${photos[currentIndex].location!.longitude.toFixed(4)}`
                  }
                </Text>
              </View>
            )}
          </View>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  imageContainer: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT * 0.75,
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 56,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  topBtn: {
    padding: Spacing.sm,
  },
  counter: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: 40,
    paddingTop: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  metaText: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '500',
  },
});
