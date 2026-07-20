import React, { memo } from 'react';
import * as Haptics from 'expo-haptics';
import { StyleSheet, TouchableOpacity, ViewStyle, StyleProp } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Shadows } from '@/theme';


export interface FloatingButtonProps {
  icon?: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  color?: string;
}

export const FloatingButton = memo(function FloatingButton({ icon = 'add', onPress, style, color }: FloatingButtonProps) {
  const { colors } = useTheme();
  


  

  const handlePressIn = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

  };
  
  const handlePressOut = () => {

  };

  return (
    <View 
     
      style={[
        styles.container,
        style
      ]}
    >
      <View style={[
        { flex: 1, borderRadius: 28, backgroundColor: color || colors.primary },
        Shadows.md]}>
        <TouchableOpacity
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel={icon === 'add' ? 'Create new item' : `Action: ${icon}`}
          activeOpacity={0.9}
          style={styles.innerButton}
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
        >
          <Ionicons name={icon} size={28} color="#ffffff" />
        </TouchableOpacity>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    zIndex: 1000,
  },
  innerButton: {
    width: '100%',
    height: '100%',
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
