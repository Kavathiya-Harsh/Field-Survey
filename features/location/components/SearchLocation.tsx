import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import { Search } from 'lucide-react-native';
import { TextField } from '@/components/ui/TextField';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing } from '@/theme';

interface SearchLocationProps {
  onSearch: (address: string) => void;
  isLoading?: boolean;
}

export const SearchLocation: React.FC<SearchLocationProps> = ({ onSearch, isLoading }) => {
  const { colors } = useTheme();
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    if (query.trim().length > 2) {
      onSearch(query.trim());
    }
  };

  return (
    <View style={styles.container}>
      <Text style={[Typography.styles.body, { color: colors.textSecondary, marginBottom: Spacing.md }]}>
        Search for an address, city, or landmark.
      </Text>
      
      <View style={styles.searchRow}>
        <View style={styles.inputContainer}>
          <TextField
            placeholder="e.g. 1600 Amphitheatre Parkway"
            value={query}
            onChangeText={setQuery}
            returnKeyType="search"
            onSubmitEditing={handleSearch}
          />
        </View>
        <TouchableOpacity 
          style={[styles.searchBtn, { backgroundColor: colors.primary }]}
          onPress={handleSearch}
          disabled={isLoading || query.trim().length < 3}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color="#FFF" />
          ) : (
            <Search size={20} color="#FFF" />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Spacing.md,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputContainer: {
    flex: 1,
    marginRight: Spacing.sm,
  },
  searchBtn: {
    width: 48,
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    // offset for the text field bottom margin
    marginBottom: Spacing.md,
  },
});
