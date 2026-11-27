// Adapted from Reacticx Button, Copyright (c) 2026 rit3zh. See ./LICENSE.
import type { ComponentPropsWithRef } from 'react';
import { Pressable, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type ButtonProps = Omit<ComponentPropsWithRef<typeof Pressable>, 'style'> & {
  style?: StyleProp<ViewStyle>;
};

export function Button({ onPressIn, onPressOut, style, ...props }: ButtonProps) {
  const scale = useSharedValue(1);
  const reduceMotion = useReducedMotion();
  const surface = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  return (
    <AnimatedPressable
      {...props}
      onPressIn={(event) => {
        if (!reduceMotion) scale.set(withTiming(0.97, { duration: 100 }));
        onPressIn?.(event);
      }}
      onPressOut={(event) => {
        if (!reduceMotion) scale.set(withTiming(1, { duration: 160 }));
        onPressOut?.(event);
      }}
      style={[style, surface]}
    />
  );
}
