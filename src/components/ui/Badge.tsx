import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { borderRadius } from '../../theme/spacing';

interface BadgeProps {
  icon: string;
  title: string;
  unlocked?: boolean;
  size?: 'sm' | 'md' | 'lg';
  style?: ViewStyle;
}

export function Badge({
  icon,
  title,
  unlocked = true,
  size = 'md',
  style,
}: BadgeProps) {
  const sizeConfig = sizes[size];

  return (
    <View
      style={[
        styles.container,
        { width: sizeConfig.width, opacity: unlocked ? 1 : 0.3 },
        style,
      ]}
    >
      <View
        style={[
          styles.iconContainer,
          {
            width: sizeConfig.iconSize,
            height: sizeConfig.iconSize,
            borderRadius: sizeConfig.iconSize / 2,
          },
          unlocked && styles.iconUnlocked,
        ]}
      >
        <Text style={{ fontSize: sizeConfig.fontSize }}>{icon}</Text>
      </View>
      <Text
        style={[styles.title, { fontSize: sizeConfig.titleSize }]}
        numberOfLines={2}
      >
        {title}
      </Text>
    </View>
  );
}

const sizes = {
  sm: { width: 60, iconSize: 40, fontSize: 18, titleSize: 10 },
  md: { width: 80, iconSize: 56, fontSize: 24, titleSize: 11 },
  lg: { width: 100, iconSize: 72, fontSize: 32, titleSize: 13 },
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 6,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: colors.cardBorder,
  },
  iconUnlocked: {
    borderColor: colors.primary,
    backgroundColor: colors.accentSoft,
  },
  title: {
    color: colors.textSecondary,
    fontWeight: typography.fontWeight.medium,
    textAlign: 'center',
  },
});
