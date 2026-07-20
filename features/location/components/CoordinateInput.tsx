import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TextField } from '@/components/ui/TextField';
import { Button } from '@/components/ui/Button';
import { Typography, Spacing } from '@/theme';
import { useTheme } from '@/hooks/useTheme';
import { Coordinates } from '../types';

interface CoordinateInputProps {
  onConfirm: (coords: Coordinates) => void;
  isLoading?: boolean;
}

export const CoordinateInput: React.FC<CoordinateInputProps> = ({ onConfirm, isLoading }) => {
  const { colors } = useTheme();
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');
  const [error, setError] = useState('');

  const handleConfirm = () => {
    const latNum = parseFloat(lat);
    const lngNum = parseFloat(lng);

    if (isNaN(latNum) || latNum < -90 || latNum > 90) {
      setError('Invalid Latitude. Must be between -90 and 90.');
      return;
    }
    
    if (isNaN(lngNum) || lngNum < -180 || lngNum > 180) {
      setError('Invalid Longitude. Must be between -180 and 180.');
      return;
    }

    setError('');
    onConfirm({ latitude: latNum, longitude: lngNum });
  };

  return (
    <View style={styles.container}>
      <Text style={[Typography.styles.body, { color: colors.textSecondary, marginBottom: Spacing.md }]}>
        Enter coordinates manually. We will automatically find the nearest address.
      </Text>

      <TextField
        label="Latitude"
        placeholder="e.g. 23.0225"
        keyboardType="numeric"
        value={lat}
        onChangeText={setLat}
      />
      
      <TextField
        label="Longitude"
        placeholder="e.g. 72.5714"
        keyboardType="numeric"
        value={lng}
        onChangeText={setLng}
      />

      {error ? (
        <Text style={[Typography.styles.caption, { color: colors.error, marginBottom: Spacing.sm }]}>{error}</Text>
      ) : null}

      <Button
        title="Confirm Coordinates"
        onPress={handleConfirm}
        loading={isLoading}
        style={{ marginTop: Spacing.md }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Spacing.md,
  },
});
