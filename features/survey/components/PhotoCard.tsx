import React, { useCallback } from 'react';
import { View, Image, StyleSheet, TouchableOpacity, Text, Alert } from 'react-native';
import Animated, { FadeIn, useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius, Shadows } from '@/theme';
import { PhotoData } from '@/features/survey/types';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface PhotoCardProps {
  photo: PhotoData;
  index: number;
  onPress: (photo: PhotoData) => void;
  onDelete: (photoId: string) => void;
}

export const PhotoCard = React.memo(function PhotoCard({ photo, index, onPress, onDelete }: PhotoCardProps) {
  const { colors, isDark } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = useCallback(() => {
    scale.value = withSpring(0.95, { damping: 15, stiffness: 400 });
  }, []);

  const handlePressOut = useCallback(() => {
    scale.value = withSpring(1, { damping: 15, stiffness: 400 });
  }, []);

  const handleDelete = useCallback(() => {
    Alert.alert('Remove Photo', 'Are you sure you want to remove this photo?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => onDelete(photo.id) },
    ]);
  }, [photo.id, onDelete]);

  const capturedTime = new Date(photo.capturedAt).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  return (
    <Animated.View entering={FadeIn.delay(index * 80).duration(300)}>
      <AnimatedTouchable
        activeOpacity={1}
        onPress={() => onPress(photo)}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[styles.container, { ...Shadows.sm }, animatedStyle]}
      >
        <Image source={{ uri: photo.uri }} style={styles.image} resizeMode="cover" />
        
        {/* Index Badge */}
        <View style={styles.indexBadge}>
          <Text style={styles.indexText}>{index + 1}</Text>
        </View>

        {/* Delete Button */}
        <TouchableOpacity 
          style={styles.deleteBtn} 
          onPress={handleDelete}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons name="close" size={16} color="#ffffff" />
        </TouchableOpacity>

        {/* Bottom Info */}
        <View style={styles.infoBar}>
          <Text style={styles.infoText}>{capturedTime}</Text>
          {photo.location && <Ionicons name="location" size={10} color="#ffffff" style={{ marginLeft: 4 }} />}
        </View>
      </AnimatedTouchable>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  container: {
    borderRadius: Radius.md,
    overflow: 'hidden',
    aspectRatio: 1,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  indexBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: 'rgba(0,0,0,0.55)',
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  indexText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '700',
  },
  deleteBtn: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: 'rgba(220,38,38,0.85)',
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingVertical: 3,
  },
  infoText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '600',
  },
});
