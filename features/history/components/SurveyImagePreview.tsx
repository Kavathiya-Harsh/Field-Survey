import React from 'react';
import { View, StyleSheet, Text, ImageBackground } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Radius, Typography } from '@/theme';
import { PhotoData } from '@/features/survey/types';
import { LinearGradient } from 'expo-linear-gradient';

interface SurveyImagePreviewProps {
  photos: PhotoData[];
  height?: number;
}

export const SurveyImagePreview: React.FC<SurveyImagePreviewProps> = ({ photos, height = 140 }) => {
  const { colors, isDark } = useTheme();

  if (!photos || photos.length === 0) {
    return (
      <View style={[styles.emptyContainer, { height, backgroundColor: isDark ? colors.surface : '#F1F5F9', borderColor: colors.border }]}>
        <Ionicons name="images-outline" size={32} color={colors.textTertiary} />
        <Text style={[Typography.styles.caption, { color: colors.textTertiary, marginTop: 8 }]}>No photos</Text>
      </View>
    );
  }

  const coverPhoto = photos[0];

  return (
    <View style={[styles.container, { height, borderColor: colors.border }]}>
      <ImageBackground
        source={{ uri: coverPhoto.uri }}
        style={StyleSheet.absoluteFillObject}
        imageStyle={{ borderRadius: Radius.md }}
        resizeMode="cover"
      >
        <LinearGradient
          colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.6)']}
          style={styles.gradient}
        />
        <View style={styles.badgeContainer}>
          <View style={[styles.badge, { backgroundColor: 'rgba(0,0,0,0.6)' }]}>
            <Ionicons name="camera" size={12} color="#ffffff" style={{ marginRight: 4 }} />
            <Text style={styles.badgeText}>{photos.length}</Text>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: Radius.md,
    borderWidth: 1,
    overflow: 'hidden',
  },
  emptyContainer: {
    width: '100%',
    borderRadius: Radius.md,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '50%',
    borderBottomLeftRadius: Radius.md,
    borderBottomRightRadius: Radius.md,
  },
  badgeContainer: {
    position: 'absolute',
    bottom: 8,
    right: 8,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '700',
  }
});
