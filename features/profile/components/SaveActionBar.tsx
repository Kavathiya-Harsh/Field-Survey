import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import Animated, { FadeInUp, FadeOutDown, Layout } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Check } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';

interface SaveActionBarProps {
  onSave: () => void;
  onCancel: () => void;
  isSaving: boolean;
  isSuccess: boolean;
  isValid: boolean;
}

export const SaveActionBar: React.FC<SaveActionBarProps> = ({
  onSave,
  onCancel,
  isSaving,
  isSuccess,
  isValid,
}) => {
  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <Animated.View 
      entering={FadeInUp.duration(400)}
      exiting={FadeOutDown.duration(400)}
      style={[
        styles.container, 
        { 
          backgroundColor: colors.surface, 
          paddingBottom: Math.max(insets.bottom, Spacing.md),
          borderTopColor: colors.border 
        }
      ]}
    >
      <TouchableOpacity 
        style={[styles.cancelBtn, { borderColor: colors.border }]} 
        onPress={onCancel}
        disabled={isSaving || isSuccess}
      >
        <Text style={[Typography.styles.button, { color: colors.textSecondary }]}>Cancel</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[
          styles.saveBtn, 
          { backgroundColor: isSuccess ? colors.success : (!isValid ? colors.border : colors.primary) }
        ]} 
        onPress={onSave}
        disabled={isSaving || isSuccess || !isValid}
        activeOpacity={0.8}
      >
        {isSaving ? (
          <ActivityIndicator color="#fff" size="small" />
        ) : isSuccess ? (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Check size={18} color="#fff" style={{ marginRight: 6 }} />
            <Text style={[Typography.styles.button, { color: '#fff' }]}>Saved!</Text>
          </View>
        ) : (
          <Text style={[Typography.styles.button, { color: !isValid ? colors.textDisabled : '#fff' }]}>
            Save Changes
          </Text>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: Spacing.md,
    borderTopWidth: 1,
    ...Shadows.md,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: Radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.sm,
  },
  saveBtn: {
    flex: 2,
    paddingVertical: 14,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
