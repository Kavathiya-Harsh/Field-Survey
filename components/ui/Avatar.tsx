import React from 'react';
import { View, Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { useTheme } from '@/hooks/useTheme';
import { Typography } from '@/theme';

export interface AvatarProps {
  source?: string | null;
  name?: string;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

export function Avatar({ source, name, size = 48, style }: AvatarProps) {
  const { colors } = useTheme();

  const getInitials = (nameStr: string) => {
    const parts = nameStr.trim().split(' ');
    if (parts.length === 0) return '?';
    if (parts.length === 1) return parts[0].substring(0, 1).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const containerStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
  };

  if (source) {
    return (
      <View style={[styles.container, containerStyle, style]}>
        <Image
          source={{ uri: source }}
          style={containerStyle as any}
          contentFit="cover"
          transition={200}
        />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        containerStyle,
        { backgroundColor: colors.primaryLight },
        style,
      ]}
    >
      <Text
        style={[
          Typography.styles.label,
          {
            color: colors.primaryDark,
            fontSize: size * 0.4, // Scale font size based on avatar size
          },
        ]}
      >
        {name ? getInitials(name) : '?'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
});
