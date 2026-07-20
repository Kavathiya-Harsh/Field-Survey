import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, Modal } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withDelay,
  withSequence,
  runOnJS,
} from 'react-native-reanimated';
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
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0);
  const checkmarkScale = useSharedValue(0);
  const contentTranslateY = useSharedValue(50);
  const contentOpacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      // Background overlay
      opacity.value = withTiming(1, { duration: 300 });

      // Circle pop
      scale.value = withSpring(1, { damping: 12, stiffness: 100 });

      // Checkmark pop with delay
      checkmarkScale.value = withDelay(300, withSpring(1, { damping: 10, stiffness: 120 }));

      // Content slide up
      contentTranslateY.value = withDelay(500, withSpring(0, { damping: 14, stiffness: 100 }));
      contentOpacity.value = withDelay(500, withTiming(1, { duration: 400 }));
    } else {
      // Reset
      opacity.value = 0;
      scale.value = 0;
      checkmarkScale.value = 0;
      contentTranslateY.value = 50;
      contentOpacity.value = 0;
    }
  }, [visible]);

  const animatedOverlayStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const animatedCircleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const animatedCheckmarkStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkmarkScale.value }],
  }));

  const animatedContentStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
    transform: [{ translateY: contentTranslateY.value }],
  }));

  if (!visible) return null;

  return (
    <Modal transparent visible={visible} animationType="none">
      <Animated.View style={[styles.overlay, { backgroundColor: colors.background }, animatedOverlayStyle]}>
        
        <View style={styles.centerContainer}>
          <Animated.View style={[styles.circle, { backgroundColor: colors.success + '20' }, animatedCircleStyle]}>
            <Animated.View style={[styles.innerCircle, { backgroundColor: colors.success }, animatedCheckmarkStyle]}>
              <Check size={48} color="#FFFFFF" strokeWidth={3} />
            </Animated.View>
          </Animated.View>

          <Animated.View style={[styles.contentContainer, animatedContentStyle]}>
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
          </Animated.View>
        </View>

      </Animated.View>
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
