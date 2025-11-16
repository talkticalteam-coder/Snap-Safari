/**
 * Spacing System
 * Consistent spacing scale for margins, padding, and layout
 */

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

export const cardSpacing = {
  padding: spacing.md,
  margin: spacing.sm,
  borderRadius: 12,
  borderRadiusLarge: 20,
} as const;

export const screenPadding = {
  horizontal: spacing.md,
  vertical: spacing.lg,
} as const;

export type Spacing = typeof spacing;
