import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Control, Controller } from 'react-hook-form';
import { Briefcase, Building, GraduationCap, Award, Tag } from 'lucide-react-native';
import { TextField } from '@/components/ui/TextField';
import { Dropdown } from '@/components/ui/Dropdown';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius, Typography, Shadows } from '@/theme';
import { ProfileFormValues } from '@/features/profile/validation/profile.schema';

interface ProfessionalInfoSectionProps {
  control: Control<ProfileFormValues>;
}

const DEPARTMENTS = [
  'Computer Science Engineering',
  'Field Operations',
  'Quality Assurance',
  'Project Management',
  'Safety & Compliance',
  'Civil Engineering',
  'Mechanical Engineering'
];

const JOB_TITLES = [
  'Survey Engineer',
  'Senior Surveyor',
  'Lead Inspector',
  'Safety Inspector',
  'Frontend Developer',
  'Project Manager',
  'Site Supervisor'
];

export const ProfessionalInfoSection: React.FC<ProfessionalInfoSectionProps> = ({ control }) => {
  const { colors, isDark } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[Typography.styles.h3, { color: colors.text, marginBottom: Spacing.md }]}>
        Professional Information
      </Text>
      
      <View style={[styles.card, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm }]}>
        <Controller
          control={control}
          name="employeeId"
          render={({ field: { onChange, onBlur, value }, fieldState }) => (
            <TextField
              label="Employee / Student ID"
              placeholder="e.g. 22012011107"
              leftIcon={<Award size={18} color={colors.textTertiary} />}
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
          name="jobTitle"
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <Dropdown
              label="Job Title / Role"
              placeholder="Select role"
              options={JOB_TITLES}
              value={value}
              onSelect={onChange}
              leftIcon={<Briefcase size={18} color={colors.textTertiary} />}
              error={error?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="department"
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <Dropdown
              label="Department"
              placeholder="Select department"
              options={DEPARTMENTS}
              value={value}
              onSelect={onChange}
              leftIcon={<Tag size={18} color={colors.textTertiary} />}
              error={error?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="company"
          render={({ field: { onChange, onBlur, value }, fieldState }) => (
            <TextField
              label="Company / College"
              placeholder="ABC Institute"
              leftIcon={<Building size={18} color={colors.textTertiary} />}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={fieldState.error?.message}
              success={fieldState.isDirty && !fieldState.invalid}
            />
          )}
        />

        <View style={styles.row}>
          <View style={styles.halfWidth}>
            <Controller
              control={control}
              name="experienceYears"
              render={({ field: { onChange, onBlur, value }, fieldState }) => (
                <TextField
                  label="Experience (Yrs)"
                  placeholder="e.g. 3"
                  keyboardType="numeric"
                  leftIcon={<Award size={18} color={colors.textTertiary} />}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={fieldState.error?.message}
                  success={fieldState.isDirty && !fieldState.invalid}
                />
              )}
            />
          </View>
          <View style={styles.halfWidth}>
            <Controller
              control={control}
              name="skills"
              render={({ field: { onChange, onBlur, value }, fieldState }) => (
                <TextField
                  label="Top Skills"
                  placeholder="Comma separated"
                  leftIcon={<GraduationCap size={18} color={colors.textTertiary} />}
                  onBlur={onBlur}
                  onChangeText={(text) => onChange(text.split(',').map(s => s.trim()))}
                  value={value.join(', ')}
                  error={fieldState.error?.message}
                  success={fieldState.isDirty && !fieldState.invalid}
                />
              )}
            />
          </View>
        </View>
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
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  halfWidth: {
    flex: 1,
  },
});
