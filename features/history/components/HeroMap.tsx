import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import { LocateFixed, Map as MapIcon, Layers } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Shadows, Radius } from '@/theme';

interface HeroMapProps {
  latitude: number;
  longitude: number;
  title?: string;
  address?: string;
}

export const HeroMap: React.FC<HeroMapProps> = ({ latitude, longitude, title, address }) => {
  const { colors, isDark } = useTheme();
  const [mapType, setMapType] = useState<'standard' | 'satellite' | 'hybrid' | 'terrain'>('standard');
  const [mapRef, setMapRef] = useState<MapView | null>(null);

  const handleLocate = () => {
    mapRef?.animateToRegion({
      latitude,
      longitude,
      latitudeDelta: 0.005,
      longitudeDelta: 0.005,
    }, 1000);
  };

  const toggleMapType = () => {
    setMapType(prev => prev === 'standard' ? 'satellite' : prev === 'satellite' ? 'hybrid' : 'standard');
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={(ref) => setMapRef(ref)}
        provider={PROVIDER_DEFAULT}
        style={styles.map}
        initialRegion={{
          latitude,
          longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
        mapType={mapType}
        userInterfaceStyle={isDark ? 'dark' : 'light'}
        showsUserLocation={true}
        showsMyLocationButton={false}
        showsCompass={false}
      >
        <Marker 
          coordinate={{ latitude, longitude }} 
          title={title} 
          description={address}
          pinColor={colors.primary}
        />
      </MapView>

      <View style={styles.floatingControls}>
        <TouchableOpacity 
          style={[styles.controlBtn, { backgroundColor: isDark ? colors.surface : '#fff', ...Shadows.sm }]} 
          onPress={toggleMapType}
        >
          {mapType === 'standard' ? (
            <Layers size={20} color={colors.text} />
          ) : (
            <MapIcon size={20} color={colors.text} />
          )}
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.controlBtn, { backgroundColor: isDark ? colors.surface : '#fff', marginTop: Spacing.sm, ...Shadows.sm }]} 
          onPress={handleLocate}
        >
          <LocateFixed size={20} color={colors.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 300,
    width: '100%',
    position: 'relative',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  floatingControls: {
    position: 'absolute',
    right: Spacing.md,
    bottom: Spacing.md,
    alignItems: 'center',
  },
  controlBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  }
});
