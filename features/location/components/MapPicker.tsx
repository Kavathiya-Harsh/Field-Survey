import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import { MapPin, LocateFixed, Check } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing } from '@/theme';
import { Coordinates } from '../types';
import * as Location from 'expo-location';

interface MapPickerProps {
  initialLocation?: Coordinates;
  onConfirm: (coords: Coordinates) => void;
  isLoading?: boolean;
}

export const MapPicker: React.FC<MapPickerProps> = ({ initialLocation, onConfirm, isLoading }) => {
  const { colors } = useTheme();
  
  const [region, setRegion] = useState<Region>({
    latitude: initialLocation?.latitude || 37.78825,
    longitude: initialLocation?.longitude || -122.4324,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  const [selectedCoords, setSelectedCoords] = useState<Coordinates | null>(initialLocation || null);
  const [mapType, setMapType] = useState<'standard' | 'satellite'>('standard');

  useEffect(() => {
    if (!initialLocation) {
      // Try to get rough current location to center map
      Location.getLastKnownPositionAsync().then((loc) => {
        if (loc) {
          setRegion({
            latitude: loc.coords.latitude,
            longitude: loc.coords.longitude,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          });
        }
      });
    }
  }, [initialLocation]);

  const handleLocateMe = async () => {
    const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
    const coords = { latitude: loc.coords.latitude, longitude: loc.coords.longitude };
    setRegion({
      ...coords,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    });
    setSelectedCoords(coords);
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        region={region}
        onRegionChangeComplete={setRegion}
        mapType={mapType}
        onPress={(e) => setSelectedCoords(e.nativeEvent.coordinate)}
      >
        {selectedCoords && (
          <Marker coordinate={selectedCoords} draggable onDragEnd={(e) => setSelectedCoords(e.nativeEvent.coordinate)}>
            <MapPin size={40} color={colors.primary} fill={colors.background} />
          </Marker>
        )}
      </MapView>

      <View style={styles.controlsOverlay}>
        <View style={styles.topControls}>
          <TouchableOpacity 
            style={[styles.iconButton, { backgroundColor: colors.surface }]}
            onPress={() => setMapType(mapType === 'standard' ? 'satellite' : 'standard')}
          >
            <Text style={[Typography.styles.caption, { color: colors.text }]}>
              {mapType === 'standard' ? '🛰 Satellite' : '🗺 Map'}
            </Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.bottomControls}>
          <TouchableOpacity 
            style={[styles.iconButton, { backgroundColor: colors.surface, marginBottom: Spacing.md }]}
            onPress={handleLocateMe}
          >
            <LocateFixed size={24} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={[styles.footer, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
        {selectedCoords ? (
          <View style={styles.footerRow}>
            <View style={{ flex: 1 }}>
              <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>Selected Coordinates</Text>
              <Text style={[Typography.styles.body, { color: colors.text }]} numberOfLines={1}>
                {selectedCoords.latitude.toFixed(5)}, {selectedCoords.longitude.toFixed(5)}
              </Text>
            </View>
            <TouchableOpacity 
              style={[styles.confirmButton, { backgroundColor: colors.primary }]}
              onPress={() => onConfirm(selectedCoords)}
              disabled={isLoading}
            >
              <Check size={20} color="#FFF" style={{ marginRight: 8 }} />
              <Text style={[Typography.styles.button, { color: '#FFF' }]}>
                {isLoading ? 'Saving...' : 'Confirm'}
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <Text style={[Typography.styles.body, { color: colors.textSecondary, textAlign: 'center' }]}>
            Tap anywhere on the map to select a location
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
    borderRadius: 16,
  },
  map: {
    flex: 1,
  },
  controlsOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'space-between',
    padding: Spacing.md,
    pointerEvents: 'box-none',
  },
  topControls: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  bottomControls: {
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
  iconButton: {
    padding: Spacing.sm,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  footer: {
    padding: Spacing.md,
    borderTopWidth: 1,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  confirmButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 8,
  },
});
