// Adapted from Reacticx Segmented Control, Copyright (c) 2026 rit3zh. See ./LICENSE.
import { useEffect, useState } from 'react';
import { I18nManager, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { ReduceMotion, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { colors, controls, spacing, typography } from '../../theme/window-seat';

type Segment<Value extends string> = { value: Value; label: string };

type SegmentedControlProps<Value extends string> = {
  options: readonly [Segment<Value>, ...Segment<Value>[]];
  value: Value;
  onChange: (value: Value) => void;
  accessibilityLabel: string;
};

export function SegmentedControl<Value extends string>({
  options,
  value,
  onChange,
  accessibilityLabel,
}: SegmentedControlProps<Value>) {
  const [width, setWidth] = useState(0);
  const currentIndex = Math.max(0, options.findIndex((option) => option.value === value));
  const position = useSharedValue(currentIndex);
  const segmentWidth = width / options.length;
  const offset = I18nManager.isRTL ? -segmentWidth : segmentWidth;

  useEffect(() => {
    position.set(withTiming(currentIndex, { duration: 180, reduceMotion: ReduceMotion.System }));
  }, [currentIndex, position]);

  const indicator = useAnimatedStyle(() => ({
    transform: [{ translateX: position.get() * offset }],
  }));

  return (
    <View style={styles.track}>
      <View
        accessibilityRole="tablist"
        accessibilityLabel={accessibilityLabel}
        style={styles.segments}
        onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}
      >
        <Animated.View
          pointerEvents="none"
          style={[styles.indicator, { width: segmentWidth }, indicator]}
        />
        {options.map(({ label, value: option }, index) => {
          const selected = index === currentIndex;
          return (
            <Pressable
              key={option}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              onPress={() => {
                if (!selected) onChange(option);
              }}
              style={styles.segment}
            >
              <Text style={[styles.label, selected ? styles.selectedLabel : null]}>{label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    padding: spacing.tight,
    backgroundColor: colors.plumWash,
    borderColor: colors.divider,
    borderWidth: 1,
    borderRadius: controls.radius,
  },
  segments: { flexDirection: 'row' },
  indicator: {
    position: 'absolute',
    start: 0,
    top: 0,
    bottom: 0,
    backgroundColor: colors.paper,
    borderColor: colors.action,
    borderWidth: 1,
    borderRadius: spacing.small,
  },
  segment: {
    flex: 1,
    minHeight: controls.minTarget,
    paddingHorizontal: spacing.small,
    paddingVertical: spacing.tight,
    justifyContent: 'center',
  },
  label: { ...typography.label, color: colors.secondaryText, textAlign: 'center' },
  selectedLabel: { color: colors.action, fontWeight: '700' },
});
