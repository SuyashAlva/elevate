import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../../theme/colors';
import { borderRadius, shadows } from '../../theme/spacing';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  gradient?: boolean;
  gradientColors?: readonly [string, string, ...string[]];
  padding?: number;
  noBorder?: boolean;
}

export function GlassCard({
  children,
  style,
  gradient = false,
  gradientColors,
  padding = 16,
  noBorder = false,
}: GlassCardProps) {
  if (gradient && gradientColors) {
    return (
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.container,
          { padding },
          !noBorder && styles.border,
          shadows.md,
          style,
        ]}
      >
        {children}
      </LinearGradient>
    );
  }

  return (
    <View
      style={[
        styles.container,
        styles.glass,
        { padding },
        !noBorder && styles.border,
        shadows.md,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  glass: {
    backgroundColor: colors.glass,
  },
  border: {
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },
});
