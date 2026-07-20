import React from 'react';
import { View, StyleSheet, Text, Switch } from 'react-native';
import { Control, Controller } from 'react-hook-form';
import { Moon, Bell, Save, Navigation, Image as ImageIcon } from 'lucide-react-native';
import { Dropdown } from '@/components/ui/Dropdown';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius, Typography, Shadows } from '@/theme';
import { ProfileFormValues } from '@/features/profile/validation/profile.schema';

interface PreferencesSectionProps {
  control: Control<ProfileFormValues>;
}

export const PreferencesSection: React.FC<PreferencesSectionProps> = ({ control }) => {
  const { colors, isDark } = useTheme();

  const THEME_OPTIONS = ['System', 'Light', 'Dark'];
  const GPS_OPTIONS = ['High', 'Balanced', 'Low'];

  const SettingSwitch = ({ icon: Icon, label, description, value, onValueChange }: any) => (
    <View style={styles.settingRow}>
      <View style={styles.settingIconContainer}>
        <Icon size={20} color={colors.textSecondary} />
      </View>
      <View style={styles.settingTextContainer}>
        <Text style={[Typography.styles.body, { color: colors.text, fontWeight: '500' }]}>{label}</Text>
        {description && (
          <Text style={[Typography.styles.caption, { color: colors.textTertiary, marginTop: 2 }]}>{description}</Text>
        )}
      </View>
      <Switch 
        value={value} 
        onValueChange={onValueChange} 
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor="#FFFFFF"
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={[Typography.styles.h3, { color: colors.text, marginBottom: Spacing.md }]}>
        Preferences
      </Text>
      
      <View style={[styles.card, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm }]}>
        
        <Controller
          control={control}
          name="theme"
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <Dropdown
              label="App Theme"
              placeholder="Select theme"
              options={THEME_OPTIONS}
              value={value}
              onSelect={onChange}
              leftIcon={<Moon size={18} color={colors.textTertiary} />}
              error={error?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="gpsAccuracyMode"
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <Dropdown
              label="GPS Accuracy Mode"
              placeholder="Select mode"
              options={GPS_OPTIONS}
              value={value}
              onSelect={onChange}
              leftIcon={<Navigation size={18} color={colors.textTertiary} />}
              error={error?.message}
            />
          )}
        />

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <Controller
          control={control}
          name="notificationsEnabled"
          render={({ field: { onChange, value } }) => (
            <SettingSwitch
              icon={Bell}
              label="Push Notifications"
              description="Receive alerts for surveys and tasks."
              value={value}
              onValueChange={onChange}
            />
          )}
        />

        <Controller
          control={control}
          name="autoSaveSurveys"
          render={({ field: { onChange, value } }) => (
            <SettingSwitch
              icon={Save}
              label="Auto-save Surveys"
              description="Automatically save progress."
              value={value}
              onValueChange={onChange}
            />
          )}
        />

        <Controller
          control={control}
          name="imageCompression"
          render={({ field: { onChange, value } }) => (
            <SettingSwitch
              icon={ImageIcon}
              label="Compress Images"
              description="Save data and storage space."
              value={value}
              onValueChange={onChange}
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
  card: {
    borderRadius: Radius.lg,
    padding: Spacing.lg,
  },
  divider: {
    height: 1,
    marginVertical: Spacing.md,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  settingIconContainer: {
    marginRight: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingTextContainer: {
    flex: 1,
    paddingRight: Spacing.md,
  },
});
