import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Control, Controller, UseFormSetValue } from 'react-hook-form';
import { MapPin, Globe, Map, Navigation, Hash, Home } from 'lucide-react-native';
import { TextField } from '@/components/ui/TextField';
import { Dropdown } from '@/components/ui/Dropdown';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius, Typography, Shadows } from '@/theme';
import { ProfileFormValues } from '@/features/profile/validation/profile.schema';
import * as Location from 'expo-location';

interface AddressSectionProps {
  control: Control<ProfileFormValues>;
  setValue: UseFormSetValue<ProfileFormValues>;
}

const COUNTRIES = ['India', 'United States', 'United Kingdom', 'Canada', 'Australia'];
const STATES = ['Gujarat', 'Maharashtra', 'Delhi', 'California', 'Texas', 'New York', 'London', 'Ontario'];
const CITIES = ['Ahmedabad', 'Surat', 'Mumbai', 'San Francisco', 'Los Angeles', 'Toronto', 'Sydney'];

export const AddressSection: React.FC<AddressSectionProps> = ({ control, setValue }) => {
  const { colors, isDark } = useTheme();
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const handleUseCurrentLocation = async () => {
    setIsLocating(true);
    setLocationError(null);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setLocationError('Permission to access location was denied');
        setIsLocating(false);
        return;
      }

      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const reverseGeocode = await Location.reverseGeocodeAsync({
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
      });

      if (reverseGeocode.length > 0) {
        const addr = reverseGeocode[0];
        if (addr.country) setValue('country', addr.country, { shouldValidate: true });
        if (addr.region) setValue('state', addr.region, { shouldValidate: true });
        if (addr.city) setValue('city', addr.city, { shouldValidate: true });
        if (addr.postalCode) setValue('pinCode', addr.postalCode, { shouldValidate: true });
        
        const streetParts = [addr.name, addr.street].filter(Boolean);
        if (streetParts.length > 0) {
          setValue('street', streetParts.join(', '), { shouldValidate: true });
        }
      }
    } catch (e) {
      setLocationError('Failed to fetch location. Please try again.');
    } finally {
      setIsLocating(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={[Typography.styles.h3, { color: colors.text }]}>
          Address Information
        </Text>
        <TouchableOpacity
          style={[styles.locationBtn, { backgroundColor: colors.primaryContainer }]}
          onPress={handleUseCurrentLocation}
          disabled={isLocating}
          activeOpacity={0.7}
        >
          {isLocating ? (
            <ActivityIndicator size="small" color={colors.primary} />
          ) : (
            <>
              <Navigation size={14} color={colors.primary} style={{ marginRight: 4 }} />
              <Text style={[Typography.styles.caption, { color: colors.primary, fontWeight: '600' }]}>
                Auto-fill
              </Text>
            </>
          )}
        </TouchableOpacity>
      </View>
      
      {locationError && (
        <Text style={[Typography.styles.caption, { color: colors.error, marginBottom: Spacing.md }]}>
          {locationError}
        </Text>
      )}
      
      <View style={[styles.card, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm }]}>
        <View style={styles.row}>
          <View style={styles.halfWidth}>
            <Controller
              control={control}
              name="country"
              render={({ field: { onChange, value }, fieldState: { error } }) => (
                <Dropdown
                  label="Country"
                  placeholder="Select"
                  options={COUNTRIES}
                  value={value}
                  onSelect={onChange}
                  leftIcon={<Globe size={18} color={colors.textTertiary} />}
                  error={error?.message}
                />
              )}
            />
          </View>
          <View style={styles.halfWidth}>
            <Controller
              control={control}
              name="state"
              render={({ field: { onChange, value }, fieldState: { error } }) => (
                <Dropdown
                  label="State"
                  placeholder="Select"
                  options={STATES}
                  value={value}
                  onSelect={onChange}
                  leftIcon={<Map size={18} color={colors.textTertiary} />}
                  error={error?.message}
                />
              )}
            />
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.halfWidth}>
            <Controller
              control={control}
              name="city"
              render={({ field: { onChange, value }, fieldState: { error } }) => (
                <Dropdown
                  label="City"
                  placeholder="Select"
                  options={CITIES}
                  value={value}
                  onSelect={onChange}
                  leftIcon={<MapPin size={18} color={colors.textTertiary} />}
                  error={error?.message}
                />
              )}
            />
          </View>
          <View style={styles.halfWidth}>
            <Controller
              control={control}
              name="pinCode"
              render={({ field: { onChange, onBlur, value }, fieldState }) => (
                <TextField
                  label="PIN / ZIP Code"
                  placeholder="e.g. 380001"
                  keyboardType="number-pad"
                  leftIcon={<Hash size={18} color={colors.textTertiary} />}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={fieldState.error?.message}
                  success={fieldState.isDirty && !fieldState.invalid}
                />
              )}
            />
          </View>
        </View>

        <Controller
          control={control}
          name="street"
          render={({ field: { onChange, onBlur, value }, fieldState }) => (
            <TextField
              label="Street Address"
              placeholder="e.g. 123 Tech Park, Innovation Hub"
              leftIcon={<Home size={18} color={colors.textTertiary} />}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={fieldState.error?.message}
              success={fieldState.isDirty && !fieldState.invalid}
            />
          )}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: Spacing.sm,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  locationBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 6,
    borderRadius: Radius.full,
  },
  card: {
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  halfWidth: {
    flex: 1,
  },
});
