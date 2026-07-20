import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';

interface InfoRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  value: string;
  isLast?: boolean;
}

function InfoRow({ icon, title, value, isLast = false }: InfoRowProps) {
  const { colors, isDark } = useTheme();

  return (
    <View style={[styles.rowContainer, !isLast && { borderBottomWidth: 1, borderBottomColor: isDark ? colors.border : '#F1F5F9' }]}>
      <View style={[styles.iconWrapper, { backgroundColor: colors.textSecondary + '10' }]}>
        <Ionicons name={icon} size={20} color={colors.textSecondary} />
      </View>
      <View style={styles.rowContent}>
        <Text style={[Typography.styles.caption, { color: colors.textSecondary, marginBottom: 2 }]}>{title}</Text>
        <Text style={[Typography.styles.body, { color: colors.text, fontWeight: '500' }]} numberOfLines={1}>{value}</Text>
      </View>
      <TouchableOpacity style={styles.editButton}>
        <Ionicons name="pencil" size={18} color={colors.primary} />
      </TouchableOpacity>
    </View>
  );
}

export function PersonalInfoCard() {
  const { colors, isDark } = useTheme();

  return (
    <Animated.View entering={FadeInDown.delay(400).duration(500)} style={styles.container}>
      <Text style={[Typography.styles.h2, { color: colors.text, marginBottom: Spacing.md }]}>Personal Information</Text>
      
      <View style={[styles.card, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.md }]}>
        <InfoRow icon="person-outline" title="Full Name" value="Harsh Kavathiya" />
        <InfoRow icon="mail-outline" title="Email" value="harsh@email.com" />
        <InfoRow icon="call-outline" title="Phone" value="+91 98765 43210" />
        <InfoRow icon="card-outline" title="Student ID" value="22012011107" />
        <InfoRow icon="business-outline" title="Department" value="Computer Science Engineering" />
        <InfoRow icon="school-outline" title="Course" value="B.Tech (CSE)" />
        <InfoRow icon="library-outline" title="College" value="ABC Institute of Technology" />
        <InfoRow icon="location-outline" title="Address" value="123 Tech Park, Innovation Hub" isLast />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  card: {
    borderRadius: Radius.card,
    overflow: 'hidden',
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  rowContent: {
    flex: 1,
    marginRight: Spacing.md,
  },
  editButton: {
    padding: Spacing.xs,
  },
});
