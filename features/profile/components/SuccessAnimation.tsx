import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, Modal } from 'react-native';

import { Check } from 'lucide-react-native';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius } from '@/theme';

const { width, height } = Dimensions.get('window');

interface SuccessAnimationProps {
  visible: boolean;
  onContinue: () => void;
}

export const SuccessAnimation: React.FC<SuccessAnimationProps> = ({ visible, onContinue }) => {
  const { colors } = useTheme();

  // Animation Values






  useEffect(() => {
    if (visible) {
      // Background overlay


      // Circle pop


      // Checkmark pop with delay


      // Content slide up


    } else {
      // Reset


      checkmarkScale.value = 0;
      contentTranslateY.value = 50;
      contentOpacity.value = 0;
    }
  }, [visible]);

  

  

  

  

  if (!visible) return null;

  return (
    <Modal transparent visible={visible} animationType="none">
      <View style={[styles.overlay, { backgroundColor: colors.background }]}>
        
        <View style={styles.centerContainer}>
          <View style={[styles.circle, { backgroundColor: colors.success + '20' }]}>
            <View style={[styles.innerCircle, { backgroundColor: colors.success }]}>
              <Check size={48} color="#FFFFFF" strokeWidth={3} />
            </View>
          </View>

          <View style={[styles.contentContainer]}>
            <Text style={[Typography.styles.h2, { color: colors.text, marginBottom: Spacing.sm }]}>
              Profile Updated!
            </Text>
            <Text style={[Typography.styles.body, { color: colors.textSecondary, textAlign: 'center', marginBottom: Spacing.xxxl }]}>
              Your changes have been successfully saved and applied.
            </Text>

            <Button
              title="Continue"
              onPress={onContinue}
              style={styles.button}
            />
          </View>
        </View>

      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  circle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  innerCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#16A34A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  contentContainer: {
    alignItems: 'center',
    width: '100%',
  },
  button: {
    width: '100%',
  }
});
