import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { Navigation } from 'lucide-react-native';
import { Typography, Spacing, Radius } from '@/theme';
import { useTheme } from '@/hooks/useTheme';
import { LocationData } from '../types';

interface MiniMapProps {
  location: LocationData;
}

export const MiniMap: React.FC<MiniMapProps> = ({ location }) => {
  const { colors } = useTheme();
  const coords = { latitude: location.latitude, longitude: location.longitude };
  
  if (!coords || !coords.latitude || !coords.longitude) return null;

  return (
    <View style={styles.container}>
      <View style={styles.mapContainer}>
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: coords.latitude,
            longitude: coords.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
          scrollEnabled={false}
          zoomEnabled={false}
          pitchEnabled={false}
          rotateEnabled={false}
        >
          <Marker coordinate={coords} />
        </MapView>
      </View>
      
      <View style={[styles.infoContainer, { backgroundColor: colors.surface }]}>
        <View style={styles.badgeRow}>
          <View style={[styles.methodBadge, { backgroundColor: colors.primary + '15' }]}>
            <Navigation size={12} color={colors.primary} style={{ marginRight: 4 }} />
            <Text style={[Typography.styles.caption, { color: colors.primary, fontWeight: '600' }]}>
              {location.method ? location.method.toUpperCase() : 'GPS'}
            </Text>
          </View>
          {location.timestamp && (
            <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>
              {new Date(location.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
          )}
        </View>
        
        <Text style={[Typography.styles.body, { color: colors.text, marginTop: Spacing.xs }]} numberOfLines={2}>
          {location.addressDetails?.formattedAddress || location.address || 'Unknown Address'}
        </Text>
        
        <Text style={[Typography.styles.caption, { color: colors.textSecondary, marginTop: 2 }]}>
          {coords.latitude.toFixed(5)}, {coords.longitude.toFixed(5)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: Radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  mapContainer: {
    height: 120,
    width: '100%',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  infoContainer: {
    padding: Spacing.md,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  methodBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
});
