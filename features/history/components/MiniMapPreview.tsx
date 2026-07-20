import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Radius } from '@/theme';

interface MiniMapPreviewProps {
  latitude: number;
  longitude: number;
  address?: string;
  height?: number;
}

export const MiniMapPreview: React.FC<MiniMapPreviewProps> = ({ latitude, longitude, address, height = 120 }) => {
  const { colors, isDark } = useTheme();
  
  return (
    <View style={[styles.container, { height, borderColor: colors.border }]}>
      <MapView
        provider={PROVIDER_DEFAULT}
        style={StyleSheet.absoluteFillObject}
        initialRegion={{
          latitude,
          longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
        scrollEnabled={false}
        zoomEnabled={false}
        pitchEnabled={false}
        rotateEnabled={false}
        userInterfaceStyle={isDark ? 'dark' : 'light'}
      >
        <Marker coordinate={{ latitude, longitude }} pinColor={colors.primary} />
      </MapView>
      {address && (
        <View style={[styles.addressOverlay, { backgroundColor: isDark ? 'rgba(15,23,42,0.85)' : 'rgba(255,255,255,0.9)' }]}>
          <Text style={[Typography.styles.caption, { color: colors.text, fontWeight: '600' }]} numberOfLines={1}>
            {address}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: Radius.md,
    overflow: 'hidden',
    borderWidth: 1,
  },
  addressOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 6,
    paddingHorizontal: 10,
  }
});
