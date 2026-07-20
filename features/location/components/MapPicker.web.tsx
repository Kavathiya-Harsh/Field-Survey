import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, TextInput } from 'react-native';
import { Check } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing } from '@/theme';
import { Coordinates } from '../types';

interface MapPickerProps {
  initialLocation?: Coordinates;
  onConfirm: (coords: Coordinates) => void;
  isLoading?: boolean;
}

export const MapPicker: React.FC<MapPickerProps> = ({ initialLocation, onConfirm, isLoading }) => {
  const { colors } = useTheme();
  
  const [latitude, setLatitude] = useState(initialLocation?.latitude?.toString() || '37.78825');
  const [longitude, setLongitude] = useState(initialLocation?.longitude?.toString() || '-122.4324');

  const selectedCoords = {
    latitude: parseFloat(latitude) || 0,
    longitude: parseFloat(longitude) || 0,
  };

  return (
    <View style={styles.container}>
      <View style={[styles.mapPlaceholder, { backgroundColor: colors.background }]}>
        <Text style={[Typography.styles.body, { color: colors.textSecondary, marginBottom: Spacing.md, textAlign: 'center' }]}>
          Interactive Map not available on web. Please enter coordinates manually.
        </Text>
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <Text style={[Typography.styles.caption, { color: colors.text }]}>Latitude</Text>
            <TextInput
              style={[styles.input, { borderColor: colors.border, color: colors.text }]}
              value={latitude}
              onChangeText={setLatitude}
              keyboardType="numeric"
            />
          </View>
          <View style={styles.inputWrapper}>
            <Text style={[Typography.styles.caption, { color: colors.text }]}>Longitude</Text>
            <TextInput
              style={[styles.input, { borderColor: colors.border, color: colors.text }]}
              value={longitude}
              onChangeText={setLongitude}
              keyboardType="numeric"
            />
          </View>
        </View>
      </View>

      <View style={[styles.footer, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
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
  mapPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  inputContainer: {
    flexDirection: 'row',
    gap: Spacing.md,
    width: '100%',
  },
  inputWrapper: {
    flex: 1,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: Spacing.sm,
    marginTop: 4,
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
