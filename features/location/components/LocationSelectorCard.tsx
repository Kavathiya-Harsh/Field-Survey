import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MapPin, Navigation, Compass, LocateFixed } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing } from '@/theme';
import { LocationData } from '../types';

interface LocationSelectorCardProps {
  location?: LocationData;
  onPress: () => void;
  error?: string;
}

export const LocationSelectorCard: React.FC<LocationSelectorCardProps> = ({ location, onPress, error }) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[Typography.styles.label, { color: colors.textSecondary, marginBottom: Spacing.xs }]}>Location</Text>
      
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onPress}
        style={[
          styles.card,
          { backgroundColor: colors.surface, borderColor: error ? colors.error : colors.border },
          location && styles.cardSelected
        ]}
      >
        <View style={styles.cardHeader}>
          <View style={[styles.iconContainer, { backgroundColor: location ? colors.primary + '15' : colors.textTertiary + '15' }]}>
            {location ? (
              <MapPin size={24} color={colors.primary} />
            ) : (
              <LocateFixed size={24} color={colors.textSecondary} />
            )}
          </View>
          
          <View style={styles.cardBody}>
            {location ? (
              <>
                <Text style={[Typography.styles.heading, { color: colors.text }]} numberOfLines={1}>
                  {location.addressDetails?.formattedAddress || location.address || 'Custom Location'}
                </Text>
                <View style={styles.coordsRow}>
                  <Compass size={14} color={colors.textSecondary} style={{ marginRight: 4 }} />
                  <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>
                    {location.latitude?.toFixed(5)}, {location.longitude?.toFixed(5)}
                  </Text>
                </View>
              </>
            ) : (
              <>
                <Text style={[Typography.styles.heading, { color: colors.text }]}>Choose a location</Text>
                <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>
                  GPS, Map, Address, or Coordinates
                </Text>
              </>
            )}
          </View>
        </View>

        {location && (
          <View style={[styles.cardFooter, { borderTopColor: colors.border }]}>
            <View style={styles.methodBadge}>
              <Navigation size={12} color={colors.textSecondary} style={{ marginRight: 4 }} />
              <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>
                {location.method ? location.method.toUpperCase() : 'GPS'}
              </Text>
            </View>
            <Text style={[Typography.styles.caption, { color: colors.primary, fontWeight: '600' }]}>
              Change Location
            </Text>
          </View>
        )}
      </TouchableOpacity>
      {error && <Text style={[Typography.styles.caption, { color: colors.error, marginTop: Spacing.xs }]}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
  },
  card: {
    borderWidth: 1,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardSelected: {
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  cardBody: {
    flex: 1,
    justifyContent: 'center',
  },
  coordsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderTopWidth: 1,
  },
  methodBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
});
