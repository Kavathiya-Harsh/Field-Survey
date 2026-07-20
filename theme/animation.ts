// Using React Native Reanimated defaults as reference
import { Easing } from 'react-native-reanimated';

export const Animation = {
  duration: {
    fast: 150,
    normal: 300,
    slow: 500,
  },
  easing: {
    linear: Easing.linear,
    easeIn: Easing.in(Easing.ease),
    easeOut: Easing.out(Easing.ease),
    easeInOut: Easing.inOut(Easing.ease),
    bounce: Easing.bounce,
  },
  spring: {
    light: {
      damping: 15,
      stiffness: 120,
      mass: 0.5,
    },
    normal: {
      damping: 20,
      stiffness: 100,
      mass: 1,
    },
    bouncy: {
      damping: 10,
      stiffness: 100,
      mass: 1,
    }
  }
};
