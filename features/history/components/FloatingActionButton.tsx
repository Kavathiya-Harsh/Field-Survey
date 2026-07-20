import React, { useCallback } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Shadows } from '@/theme';



interface FloatingActionButtonProps {
  onPress: () => void;
}

export const FloatingActionButton = React.memo(function FloatingActionButton({ onPress }: FloatingActionButtonProps) {
  const { colors } = useTheme();


  

  const handlePressIn = useCallback(() => {

  }, []);

  const handlePressOut = useCallback(() => {

  }, []);

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[styles.fab, { backgroundColor: colors.primary, ...Shadows.lg }]}
      >
        <Ionicons name="add" size={28} color="#ffffff" />
      </TouchableOpacity>
    </View>
  );
});

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 100,
    right: 24,
    zIndex: 100,
  },
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
