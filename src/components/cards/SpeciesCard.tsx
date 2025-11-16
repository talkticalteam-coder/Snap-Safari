/**
 * Species Card Component
 * Collectible card display with rarity-based styling
 */

import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SpeciesCard as SpeciesCardType } from '@/types';
import { theme } from '@/theme';
import { Badge } from '../ui/Badge';

const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_WIDTH = (SCREEN_WIDTH - theme.spacing.md * 3) / 2; // 2 columns with spacing

interface SpeciesCardProps {
  card: SpeciesCardType;
  onPress?: () => void;
  size?: 'small' | 'medium' | 'large';
}

export const SpeciesCard: React.FC<SpeciesCardProps> = ({
  card,
  onPress,
  size = 'medium',
}) => {
  const { species, isOutOfRange } = card;
  const rarityColors = theme.colors.rarityGradient[species.rarity];

  const cardWidth = size === 'small' ? CARD_WIDTH * 0.8 : size === 'large' ? CARD_WIDTH * 1.2 : CARD_WIDTH;
  const cardHeight = cardWidth * 1.4;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={0.9}
      style={[styles.container, { width: cardWidth }]}
    >
      <LinearGradient
        colors={rarityColors}
        style={[styles.card, { height: cardHeight }, theme.shadows.lg]}
      >
        {/* Card Border Glow */}
        <View style={styles.glowBorder} />

        {/* Species Image */}
        <View style={styles.imageContainer}>
          {species.imageUrl ? (
            <Image source={{ uri: species.imageUrl }} style={styles.image} resizeMode="cover" />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Text style={styles.placeholderText}>?</Text>
            </View>
          )}
        </View>

        {/* Card Info */}
        <View style={styles.infoContainer}>
          {/* Rarity Badge */}
          <Badge
            label={species.rarity}
            variant="rarity"
            rarity={species.rarity}
            size="small"
            style={styles.rarityBadge}
          />

          {/* Species Name */}
          <Text style={styles.commonName} numberOfLines={1}>
            {species.commonName}
          </Text>
          <Text style={styles.scientificName} numberOfLines={1}>
            {species.scientificName}
          </Text>

          {/* Stats Row */}
          <View style={styles.statsRow}>
            {/* Danger Score */}
            <View style={styles.stat}>
              <Text style={styles.statLabel}>DANGER</Text>
              <Text style={styles.statValue}>{species.dangerScore}/10</Text>
            </View>

            {/* Out of Range Badge */}
            {isOutOfRange && (
              <Badge label="OUT OF RANGE" variant="warning" size="small" />
            )}
          </View>
        </View>

        {/* Category Icon/Badge (top right) */}
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{species.category.charAt(0)}</Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
  },
  card: {
    borderRadius: theme.cardSpacing.borderRadius,
    overflow: 'hidden',
    position: 'relative',
  },
  glowBorder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: theme.cardSpacing.borderRadius,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  imageContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    margin: theme.spacing.xs,
    borderRadius: theme.borderRadius.md,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  placeholderText: {
    fontSize: 48,
    color: theme.colors.white,
    fontWeight: theme.fontWeights.bold,
  },
  infoContainer: {
    padding: theme.spacing.sm,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  rarityBadge: {
    marginBottom: theme.spacing.xs,
  },
  commonName: {
    fontSize: theme.fontSizes.md,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.white,
    marginBottom: 2,
  },
  scientificName: {
    fontSize: theme.fontSizes.xs,
    fontStyle: 'italic',
    color: theme.colors.white,
    opacity: 0.8,
    marginBottom: theme.spacing.xs,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: theme.spacing.xs,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.white,
    opacity: 0.7,
  },
  statValue: {
    fontSize: theme.fontSizes.sm,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.white,
  },
  categoryBadge: {
    position: 'absolute',
    top: theme.spacing.sm,
    right: theme.spacing.sm,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  categoryText: {
    fontSize: theme.fontSizes.md,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.white,
  },
});
