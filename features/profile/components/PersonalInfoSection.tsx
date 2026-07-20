import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Control, Controller } from 'react-hook-form';
import { User, Mail, Phone, Calendar } from 'lucide-react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Platform, TouchableOpacity, useState } from 'react-native';
import { TextField } from '@/components/ui/TextField';
import { useTheme } from '@/hooks/useTheme';
import { Spacing } from '@/theme';
import { ProfileFormValues } from '@/features/profile/validation/profile.schema';

interface PersonalInfoSectionProps {
  control: Control<ProfileFormValues>;
}

export const PersonalInfoSection: React.FC<PersonalInfoSectionProps> = ({ control }) => {
  const { colors } = useTheme();
  const [showDatePicker, setShowDatePicker] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.halfWidth}>
          <Controller
            control={control}
            name="firstName"
            render={({ field: { onChange, onBlur, value }, fieldState }) => (
              <TextField
                label="First Name"
                placeholder="John"
                leftIcon={<User size={18} color={colors.textTertiary} />}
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
            name="lastName"
            render={({ field: { onChange, onBlur, value }, fieldState }) => (
              <TextField
                label="Last Name"
                placeholder="Doe"
                leftIcon={<User size={18} color={colors.textTertiary} />}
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

      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value }, fieldState }) => (
          <TextField
            label="Email Address"
            placeholder="john.doe@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            leftIcon={<Mail size={18} color={colors.textTertiary} />}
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
        name="phone"
        render={({ field: { onChange, onBlur, value }, fieldState }) => (
          <TextField
            label="Mobile Number"
            placeholder="+1 234 567 8900"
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

      <Controller
        control={control}
        name="dob"
        render={({ field: { onChange, value }, fieldState }) => (
          <>
            <TouchableOpacity onPress={() => setShowDatePicker(true)} activeOpacity={0.8}>
              <View pointerEvents="none">
                <TextField
                  label="Date of Birth"
                  placeholder="Select Date"
                  leftIcon={<Calendar size={18} color={colors.textTertiary} />}
                  value={value || ''}
                  error={fieldState.error?.message}
                  success={fieldState.isDirty && !fieldState.invalid}
                  editable={false}
                />
              </View>
            </TouchableOpacity>
            {showDatePicker && (
              <DateTimePicker
                value={value ? new Date(value) : new Date()}
                mode="date"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={(event: any, selectedDate?: Date) => {
                  setShowDatePicker(Platform.OS === 'ios');
                  if (selectedDate && event.type !== 'dismissed') {
                    onChange(selectedDate.toISOString().split('T')[0]);
                  }
                  if (Platform.OS === 'android') {
                     setShowDatePicker(false);
                  }
                }}
              />
            )}
          </>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: Spacing.sm,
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
