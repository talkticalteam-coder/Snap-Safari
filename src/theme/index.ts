/**
 * Theme Configuration
 * Central theme export with all design tokens
 */

import { colors } from './colors';
import { spacing, cardSpacing, screenPadding } from './spacing';
import { typography, fontSizes, fontWeights, lineHeights } from './typography';
import { shadows } from './shadows';

export const theme = {
  colors,
  spacing,
  cardSpacing,
  screenPadding,
  typography,
  fontSizes,
  fontWeights,
  lineHeights,
  shadows,

  // Common reusable styles
  borderRadius: {
    sm: 6,
    md: 12,
    lg: 20,
    xl: 30,
    round: 9999,
  },

  // Animation timings
  animation: {
    fast: 200,
    normal: 300,
    slow: 500,
  },

  // Common dimensions
  dimensions: {
    buttonHeight: 48,
    inputHeight: 48,
    cardWidth: 160,
    cardHeight: 220,
    headerHeight: 60,
    tabBarHeight: 60,
  },
} as const;

export type Theme = typeof theme;

// Export individual modules
export { colors } from './colors';
export { spacing, cardSpacing, screenPadding } from './spacing';
export { typography, fontSizes, fontWeights, lineHeights } from './typography';
export { shadows } from './shadows';
