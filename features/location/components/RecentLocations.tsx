import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text, ScrollView } from 'react-native';
import { Clock, MapPin } from 'lucide-react-native';
import { useLocationStore } from '../store/locationStore';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing } from '@/theme';
import { SavedLocation } from '../types';

interface RecentLocationsProps {
  onSelect: (location: SavedLocation) => void;
}

export const RecentLocations: React.FC<RecentLocationsProps> = ({ onSelect }) => {
  const { colors } = useTheme();
  const { recents, clearRecents } = useLocationStore();

  if (recents.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Clock size={48} color={colors.textTertiary} />
        <Text style={[Typography.styles.body, { color: colors.textSecondary, marginTop: Spacing.md }]}>
          No recent locations found.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: Spacing.md }}>
      <View style={styles.header}>
        <Text style={[Typography.styles.heading, { color: colors.text }]}>Recent Locations</Text>
        <TouchableOpacity onPress={clearRecents}>
          <Text style={[Typography.styles.caption, { color: colors.error }]}>Clear All</Text>
        </TouchableOpacity>
      </View>
      
      {recents.map((recent) => (
        <TouchableOpacity
          key={recent.id}
          style={[styles.item, { borderBottomColor: colors.border }]}
          onPress={() => onSelect(recent)}
        >
          <View style={[styles.iconContainer, { backgroundColor: colors.textTertiary + '15' }]}>
            <MapPin size={20} color={colors.textSecondary} />
          </View>
          
          <View style={styles.itemContent}>
            <Text style={[Typography.styles.body, { color: colors.text }]} numberOfLines={1}>
              {recent.name || recent.address || recent.addressDetails?.formattedAddress}
            </Text>
            <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>
              {new Date(recent.createdAt).toLocaleDateString()} • {recent.latitude?.toFixed(4) ?? '0.0000'}, {recent.longitude?.toFixed(4) ?? '0.0000'}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  itemContent: {
    flex: 1,
    justifyContent: 'center',
  },
});
