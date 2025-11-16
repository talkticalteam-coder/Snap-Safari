/**
 * Badge Component
 * Small label for status, rarity, categories, etc.
 */

import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { theme } from '@/theme';
import { RarityTier } from '@/types';

interface BadgeProps {
  label: string;
  variant?: 'default' | 'rarity' | 'category' | 'success' | 'warning' | 'error';
  rarity?: RarityTier;
  size?: 'small' | 'medium';
  style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'default',
  rarity,
  size = 'medium',
  style,
}) => {
  const backgroundColor =
    variant === 'rarity' && rarity
      ? theme.colors.rarity[rarity]
      : variant === 'success'
        ? theme.colors.success
        : variant === 'warning'
          ? theme.colors.warning
          : variant === 'error'
            ? theme.colors.error
            : theme.colors.textMuted;

  return (
    <View
      style={[
        styles.base,
        { backgroundColor },
        size === 'small' && styles.small,
        size === 'medium' && styles.medium,
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          size === 'small' && styles.textSmall,
          size === 'medium' && styles.textMedium,
        ]}
      >
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: theme.borderRadius.sm,
    alignSelf: 'flex-start',
    alignItems: 'center',
    justifyContent: 'center',
  },
  small: {
    paddingHorizontal: theme.spacing.xs,
    paddingVertical: 2,
  },
  medium: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
  },
  text: {
    color: theme.colors.white,
    fontWeight: theme.fontWeights.semibold,
    textTransform: 'uppercase',
  },
  textSmall: {
    fontSize: 10,
  },
  textMedium: {
    fontSize: theme.fontSizes.xs,
  },
});
