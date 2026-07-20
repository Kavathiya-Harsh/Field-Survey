import React, { useState, forwardRef, memo } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TextInputProps,
  StyleProp,
  ViewStyle,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Typography, Radius } from '@/theme';
import { Ionicons } from '@expo/vector-icons';

export interface TextFieldProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
  isPassword?: boolean;
  success?: boolean;
}

export const TextField = memo(forwardRef<TextInput, TextFieldProps>(({
  label,
  error,
  leftIcon,
  rightIcon,
  containerStyle,
  isPassword = false,
  success = false,
  style,
  onFocus,
  onBlur,
  ...props
}, ref) => {
  const { colors } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [secureText, setSecureText] = useState(isPassword);

  const handleFocus = (e: any) => {
    setIsFocused(true);
    if (onFocus) onFocus(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    if (onBlur) onBlur(e);
  };

  const getBorderColor = () => {
    if (error) return colors.error;
    if (isFocused) return colors.primary;
    return colors.border;
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <Text style={[Typography.styles.label, { color: colors.textSecondary, marginBottom: Spacing.xs }]}>
          {label}
        </Text>
      )}
      
      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: colors.surface,
            borderColor: getBorderColor(),
            borderWidth: 1.5,
          },
        ]}
      >
        {leftIcon && <View style={styles.leftIconContainer}>{leftIcon}</View>}
        
        <TextInput
          style={[
            styles.input,
            { color: colors.text },
            Typography.styles.body,
            style,
          ]}
          placeholderTextColor={colors.textTertiary}
          onFocus={handleFocus}
          onBlur={handleBlur}
          secureTextEntry={secureText}
          ref={ref}
          {...props}
        />

        {isPassword && (
          <TouchableOpacity
            style={styles.rightIconContainer}
            onPress={() => setSecureText(!secureText)}
          >
            <Ionicons
              name={secureText ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={colors.textSecondary}
            />
          </TouchableOpacity>
        )}

        {!isPassword && rightIcon ? (
          <View style={styles.rightIconContainer}>{rightIcon}</View>
        ) : null}

        {!isPassword && !rightIcon && error && (
           <View style={styles.rightIconContainer}>
             <Ionicons name="alert-circle" size={20} color={colors.error} />
           </View>
        )}

        {!isPassword && !rightIcon && !error && success && (
           <View style={styles.rightIconContainer}>
             <Ionicons name="checkmark-circle" size={20} color={colors.success} />
           </View>
        )}
      </View>

      {error && (
        <View style={styles.errorContainer}>
          <Ionicons name="warning" size={14} color={colors.error} style={{ marginRight: 4 }} />
          <Text style={[Typography.styles.caption, { color: colors.error }]}>
            {error}
          </Text>
        </View>
      )}
    </View>
  );
}));

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: Spacing.md,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radius.input,
    height: 52,
    paddingHorizontal: Spacing.lg,
  },
  input: {
    flex: 1,
    height: '100%',
    paddingVertical: 0, // fixes Android padding issue
  },
  leftIconContainer: {
    marginRight: Spacing.sm,
  },
  rightIconContainer: {
    marginLeft: Spacing.sm,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
});
