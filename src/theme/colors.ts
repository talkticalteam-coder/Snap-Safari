/**
 * Color Palette
 * Wildlife-themed color system with card game aesthetics
 */

export const colors = {
  // Primary brand colors - earthy, nature-inspired
  primary: '#2D6A4F', // Forest green
  primaryLight: '#40916C',
  primaryDark: '#1B4332',

  // Secondary - wildlife accent
  secondary: '#D4A574', // Sandy/safari tan
  secondaryLight: '#E8C9A0',
  secondaryDark: '#B8865C',

  // Backgrounds
  background: '#0F1419', // Deep dark (card game aesthetic)
  backgroundLight: '#1C2631',
  backgroundCard: '#232D3F',

  // Text colors
  text: '#FFFFFF',
  textSecondary: '#B8C5D6',
  textMuted: '#6B7C93',

  // UI elements
  border: '#2F3B4D',
  borderLight: '#3F4F66',
  divider: '#1F2937',

  // Status colors
  success: '#52B788',
  warning: '#F4A261',
  error: '#E63946',
  info: '#4EA8DE',

  // Rarity tier colors (card game inspired)
  rarity: {
    COMMON: '#9CA3AF', // Gray
    UNCOMMON: '#6EE7B7', // Green
    RARE: '#60A5FA', // Blue
    EPIC: '#A78BFA', // Purple
    LEGENDARY: '#FBBF24', // Gold
  },

  // Rarity gradients for card backgrounds
  rarityGradient: {
    COMMON: ['#6B7280', '#4B5563'],
    UNCOMMON: ['#34D399', '#059669'],
    RARE: ['#3B82F6', '#1D4ED8'],
    EPIC: ['#8B5CF6', '#6D28D9'],
    LEGENDARY: ['#F59E0B', '#D97706'],
  },

  // Category colors (subtle accent for different animal types)
  category: {
    MAMMAL: '#D97706', // Amber
    BIRD: '#0EA5E9', // Sky blue
    REPTILE: '#10B981', // Emerald
  },

  // Utility
  overlay: 'rgba(0, 0, 0, 0.7)',
  overlayLight: 'rgba(0, 0, 0, 0.4)',
  shimmer: 'rgba(255, 255, 255, 0.1)',
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
} as const;

export type Colors = typeof colors;
