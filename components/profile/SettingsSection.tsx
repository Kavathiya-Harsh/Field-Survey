import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';

interface SettingRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  type?: 'link' | 'switch';
  value?: boolean;
  onValueChange?: (val: boolean) => void;
  isLast?: boolean;
  color: string;
}

function SettingRow({ icon, title, subtitle, type = 'link', value, onValueChange, isLast = false, color }: SettingRowProps) {
  const { colors, isDark } = useTheme();

  return (
    <TouchableOpacity activeOpacity={type === 'link' ? 0.7 : 1} style={[styles.row, !isLast && { borderBottomWidth: 1, borderBottomColor: isDark ? colors.border : '#F1F5F9' }]}>
      <View style={[styles.iconWrapper, { backgroundColor: color + '15' }]}>
        <Ionicons name={icon} size={20} color={color} />
      </View>
      
      <View style={styles.rowContent}>
        <Text style={[Typography.styles.body, { color: colors.text, fontWeight: '500' }]}>{title}</Text>
        {subtitle && <Text style={[Typography.styles.caption, { color: colors.textSecondary, marginTop: 2 }]}>{subtitle}</Text>}
      </View>

      {type === 'link' ? (
        <Ionicons name="chevron-forward" size={20} color={colors.textDisabled} />
      ) : (
        <Switch 
          value={value} 
          onValueChange={onValueChange} 
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor="#ffffff"
        />
      )}
    </TouchableOpacity>
  );
}

export function SettingsSection() {
  const { colors, isDark } = useTheme();
  const [pushEnabled, setPushEnabled] = useState(true);
  const [locationEnabled, setLocationEnabled] = useState(true);

  return (
    <Animated.View entering={FadeInDown.delay(500).duration(500)} style={styles.container}>
      <Text style={[Typography.styles.h2, { color: colors.text, marginBottom: Spacing.md }]}>Account Settings</Text>
      
      <View style={[styles.card, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.md }]}>
        <SettingRow 
          icon="notifications" title="Push Notifications" subtitle="Receive survey alerts" 
          type="switch" value={pushEnabled} onValueChange={setPushEnabled} color={colors.primary} 
        />
        <SettingRow 
          icon="location" title="Location Services" subtitle="Required for GPS tracking" 
          type="switch" value={locationEnabled} onValueChange={setLocationEnabled} color={colors.secondary} 
        />
        <SettingRow 
          icon="shield-checkmark" title="Security & Privacy" subtitle="FaceID, Passcode, Data" 
          color={colors.success} 
        />
        <SettingRow 
          icon="globe" title="Language" subtitle="English (US)" 
          color={colors.warning} 
        />
        <SettingRow 
          icon="information-circle" title="Help & Support" subtitle="FAQ and Contact" 
          isLast color={colors.textSecondary} 
        />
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  rowContent: {
    flex: 1,
    marginRight: Spacing.md,
  },
});
