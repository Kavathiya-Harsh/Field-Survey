import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius } from '@/theme';

interface EmptyPhotoStateProps {
  onCamera: () => void;
  onGallery: () => void;
}

export const EmptyPhotoState = React.memo(function EmptyPhotoState({ onCamera, onGallery }: EmptyPhotoStateProps) {
  const { colors, isDark } = useTheme();

  return (
    <Animated.View entering={FadeInDown.duration(400).springify()} style={[styles.container, { borderColor: colors.border, backgroundColor: isDark ? colors.surface : '#F8FAFC' }]}>
      <View style={[styles.iconCircle, { backgroundColor: colors.primary + '12' }]}>
        <Ionicons name="images-outline" size={36} color={colors.primary} />
      </View>
      <Text style={[styles.title, { color: colors.text }]}>No photos attached</Text>
      <Text style={[styles.description, { color: colors.textSecondary }]}>
        Capture or upload site inspection images
      </Text>

      <View style={styles.actionRow}>
        <TouchableOpacity
          activeOpacity={0.7}
          style={[styles.actionBtn, { backgroundColor: colors.primary }]}
          onPress={onCamera}
        >
          <Ionicons name="camera" size={20} color="#ffffff" />
          <Text style={styles.actionBtnText}>Camera</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.7}
          style={[styles.actionBtn, { backgroundColor: isDark ? colors.surface : '#ffffff', borderWidth: 1, borderColor: colors.border }]}
          onPress={onGallery}
        >
          <Ionicons name="images" size={20} color={colors.primary} />
          <Text style={[styles.actionBtnText, { color: colors.text }]}>Gallery</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: Radius.card,
    padding: Spacing.xl,
    alignItems: 'center',
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  description: {
    fontSize: 14,
    fontWeight: '400',
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  actionRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: Radius.button,
    gap: Spacing.sm,
  },
  actionBtnText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
});
