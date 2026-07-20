import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text, ScrollView } from 'react-native';
import { Star, MapPin, Trash2 } from 'lucide-react-native';
import { useLocationStore } from '../store/locationStore';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing } from '@/theme';
import { SavedLocation } from '../types';

interface FavoriteLocationsProps {
  onSelect: (location: SavedLocation) => void;
}

export const FavoriteLocations: React.FC<FavoriteLocationsProps> = ({ onSelect }) => {
  const { colors } = useTheme();
  const { favorites, removeFavorite } = useLocationStore();

  if (favorites.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Star size={48} color={colors.textTertiary} />
        <Text style={[Typography.styles.body, { color: colors.textSecondary, marginTop: Spacing.md }]}>
          No favorite locations saved.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: Spacing.md }}>
      <Text style={[Typography.styles.heading, { color: colors.text, marginBottom: Spacing.md }]}>Favorite Locations</Text>
      
      {favorites.map((fav) => (
        <View key={fav.id} style={[styles.itemContainer, { borderBottomColor: colors.border }]}>
          <TouchableOpacity
            style={styles.item}
            onPress={() => onSelect(fav)}
          >
            <View style={[styles.iconContainer, { backgroundColor: colors.warning + '15' }]}>
              <Star size={20} color={colors.warning} />
            </View>
            
            <View style={styles.itemContent}>
              <Text style={[Typography.styles.body, { color: colors.text, fontWeight: '600' }]} numberOfLines={1}>
                {fav.name}
              </Text>
              <Text style={[Typography.styles.caption, { color: colors.textSecondary }]} numberOfLines={1}>
                {fav.address || fav.addressDetails?.formattedAddress}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.deleteBtn}
            onPress={() => removeFavorite(fav.id)}
          >
            <Trash2 size={20} color={colors.error} />
          </TouchableOpacity>
        </View>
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
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
  },
  item: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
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
    marginRight: Spacing.sm,
  },
  deleteBtn: {
    padding: Spacing.sm,
  },
});
