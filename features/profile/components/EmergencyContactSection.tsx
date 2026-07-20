import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Control, Controller } from 'react-hook-form';
import { User, Phone, Users } from 'lucide-react-native';
import { TextField } from '@/components/ui/TextField';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius, Typography, Shadows } from '@/theme';
import { ProfileFormValues } from '@/features/profile/validation/profile.schema';

interface EmergencyContactSectionProps {
  control: Control<ProfileFormValues>;
}

export const EmergencyContactSection: React.FC<EmergencyContactSectionProps> = ({ control }) => {
  const { colors, isDark } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[Typography.styles.h3, { color: colors.text, marginBottom: Spacing.md }]}>
        Emergency Contact
      </Text>
      
      <View style={[styles.card, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm }]}>
        <Controller
          control={control}
          name="emergencyContactName"
          render={({ field: { onChange, onBlur, value }, fieldState }) => (
            <TextField
              label="Contact Name"
              placeholder="e.g. John Doe"
              leftIcon={<User size={18} color={colors.textTertiary} />}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={fieldState.error?.message}
              success={fieldState.isDirty && !fieldState.invalid}
            />
          )}
        />

        <Controller
          control={control}
          name="emergencyContactRelationship"
          render={({ field: { onChange, onBlur, value }, fieldState }) => (
            <TextField
              label="Relationship"
              placeholder="e.g. Parent, Sibling, Friend"
              leftIcon={<Users size={18} color={colors.textTertiary} />}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={fieldState.error?.message}
              success={fieldState.isDirty && !fieldState.invalid}
            />
          )}
        />

        <Controller
          control={control}
          name="emergencyContactPhone"
          render={({ field: { onChange, onBlur, value }, fieldState }) => (
            <TextField
              label="Phone Number"
              placeholder="e.g. +91 98765 43210"
              keyboardType="phone-pad"
              leftIcon={<Phone size={18} color={colors.textTertiary} />}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={fieldState.error?.message}
              success={fieldState.isDirty && !fieldState.invalid}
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
    paddingBottom: Spacing.sm,
  },
});
