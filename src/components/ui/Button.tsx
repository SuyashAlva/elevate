import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { colors } from '../../theme/colors';
import { borderRadius } from '../../theme/spacing';
import { typography } from '../../theme/typography';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  style,
  textStyle,
  fullWidth = false,
}: ButtonProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96, { damping: 15, stiffness: 300 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  };

  const sizeStyles = sizeMap[size];
  const isDisabled = disabled || loading;

  if (variant === 'primary') {
    return (
      <AnimatedTouchable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={isDisabled}
        activeOpacity={0.8}
        style={[
          animatedStyle,
          fullWidth && { width: '100%' },
          { opacity: isDisabled ? 0.5 : 1 },
          style,
        ]}
      >
        <LinearGradient
          colors={colors.gradient.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.base, sizeStyles.container]}
        >
          {loading ? (
            <ActivityIndicator color={colors.black} />
          ) : (
            <>
              {icon}
              <Text style={[styles.primaryText, sizeStyles.text, textStyle]}>
                {title}
              </Text>
            </>
          )}
        </LinearGradient>
      </AnimatedTouchable>
    );
  }

  return (
    <AnimatedTouchable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={isDisabled}
      activeOpacity={0.7}
      style={[
        animatedStyle,
        styles.base,
        sizeStyles.container,
        variantStyles[variant],
        fullWidth && { width: '100%' },
        { opacity: isDisabled ? 0.5 : 1 },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'ghost' ? colors.primary : colors.text}
        />
      ) : (
        <>
          {icon}
          <Text
            style={[
              variantTextStyles[variant],
              sizeStyles.text,
              textStyle,
            ]}
          >
            {title}
          </Text>
        </>
      )}
    </AnimatedTouchable>
  );
}

const sizeMap = {
  sm: {
    container: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: borderRadius.md },
    text: { fontSize: typography.fontSize.sm },
  },
  md: {
    container: { paddingHorizontal: 24, paddingVertical: 14, borderRadius: borderRadius.lg },
    text: { fontSize: typography.fontSize.md },
  },
  lg: {
    container: { paddingHorizontal: 32, paddingVertical: 18, borderRadius: borderRadius.xl },
    text: { fontSize: typography.fontSize.lg },
  },
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryText: {
    color: colors.black,
    fontWeight: typography.fontWeight.semibold,
  },
});

const variantStyles: Record<string, ViewStyle> = {
  secondary: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  danger: {
    backgroundColor: colors.errorSoft,
    borderWidth: 1,
    borderColor: colors.error,
  },
  success: {
    backgroundColor: colors.successSoft,
    borderWidth: 1,
    borderColor: colors.success,
  },
};

const variantTextStyles: Record<string, TextStyle> = {
  secondary: {
    color: colors.text,
    fontWeight: typography.fontWeight.semibold,
  },
  ghost: {
    color: colors.primary,
    fontWeight: typography.fontWeight.semibold,
  },
  danger: {
    color: colors.error,
    fontWeight: typography.fontWeight.semibold,
  },
  success: {
    color: colors.success,
    fontWeight: typography.fontWeight.semibold,
  },
};
