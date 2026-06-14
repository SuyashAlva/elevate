import React, { useEffect } from 'react';
import { Text, StyleSheet, TextStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

const AnimatedText = Animated.createAnimatedComponent(Text);

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  style?: TextStyle;
  duration?: number;
  decimals?: number;
}

export function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  style,
  duration = 1000,
  decimals = 0,
}: AnimatedCounterProps) {
  const animatedValue = useSharedValue(0);

  useEffect(() => {
    animatedValue.value = withTiming(value, {
      duration,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
  }, [value]);

  const animatedProps = useAnimatedProps(() => {
    const val = decimals > 0
      ? animatedValue.value.toFixed(decimals)
      : Math.floor(animatedValue.value).toString();
    return {
      text: `${prefix}${val}${suffix}`,
    } as any;
  });

  return (
    <AnimatedText
      style={[styles.text, style]}
      animatedProps={animatedProps}
    >
      {`${prefix}${decimals > 0 ? value.toFixed(decimals) : Math.floor(value)}${suffix}`}
    </AnimatedText>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: typography.fontSize['4xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text,
  },
});
