/**
 * Large Species Card Component
 * Full-width card for detail view with all information
 */

import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SpeciesCard as SpeciesCardType } from '@/types';
import { theme } from '@/theme';
import { Badge } from '../ui/Badge';

interface SpeciesCardLargeProps {
  card: SpeciesCardType;
}

export const SpeciesCardLarge: React.FC<SpeciesCardLargeProps> = ({ card }) => {
  const { species, capturedAt, location, isOutOfRange } = card;
  const rarityColors = theme.colors.rarityGradient[species.rarity];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={rarityColors} style={[styles.card, theme.shadows.xl]}>
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.badges}>
            <Badge label={species.rarity} variant="rarity" rarity={species.rarity} />
            <Badge
              label={species.category}
              style={{ backgroundColor: theme.colors.category[species.category] }}
            />
            {isOutOfRange && <Badge label="OUT OF RANGE" variant="warning" />}
          </View>
        </View>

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

        {/* Species Info */}
        <View style={styles.infoSection}>
          <Text style={styles.commonName}>{species.commonName}</Text>
          <Text style={styles.scientificName}>{species.scientificName}</Text>

          {/* Stats Grid */}
          <View style={styles.statsGrid}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>DANGER</Text>
              <Text style={styles.statValue}>{species.dangerScore}/10</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>RARITY</Text>
              <Text style={styles.statValue}>{species.rarity}</Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.sectionText}>{species.description}</Text>
          </View>

          {/* Habitat */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Habitat</Text>
            <Text style={styles.sectionText}>{species.habitat}</Text>
          </View>

          {/* Fun Fact */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Fun Fact</Text>
            <Text style={styles.sectionText}>{species.funFact}</Text>
          </View>

          {/* Capture Info */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Captured</Text>
            <Text style={styles.sectionText}>
              {new Date(capturedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Text>
            {location && (
              <Text style={styles.sectionTextSmall}>
                Location: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
              </Text>
            )}
          </View>

          {/* Conservation Status */}
          {species.conservationStatus && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Conservation Status</Text>
              <Text style={styles.sectionText}>{species.conservationStatus}</Text>
            </View>
          )}
        </View>
      </LinearGradient>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  card: {
    margin: theme.spacing.md,
    borderRadius: theme.cardSpacing.borderRadiusLarge,
    overflow: 'hidden',
  },
  header: {
    padding: theme.spacing.md,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.xs,
  },
  imageContainer: {
    width: '100%',
    height: 300,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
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
    fontSize: 96,
    color: theme.colors.white,
    fontWeight: theme.fontWeights.bold,
  },
  infoSection: {
    padding: theme.spacing.lg,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  commonName: {
    fontSize: theme.fontSizes.xxl,
    fontWeight: theme.fontWeights.extrabold,
    color: theme.colors.white,
    marginBottom: theme.spacing.xs,
  },
  scientificName: {
    fontSize: theme.fontSizes.lg,
    fontStyle: 'italic',
    color: theme.colors.white,
    opacity: 0.9,
    marginBottom: theme.spacing.lg,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  statBox: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: theme.fontSizes.xs,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.white,
    opacity: 0.7,
    marginBottom: theme.spacing.xs,
  },
  statValue: {
    fontSize: theme.fontSizes.xl,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.white,
  },
  section: {
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: theme.fontSizes.sm,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.white,
    textTransform: 'uppercase',
    marginBottom: theme.spacing.xs,
    opacity: 0.7,
  },
  sectionText: {
    fontSize: theme.fontSizes.md,
    color: theme.colors.white,
    lineHeight: theme.fontSizes.md * 1.6,
  },
  sectionTextSmall: {
    fontSize: theme.fontSizes.sm,
    color: theme.colors.white,
    opacity: 0.8,
    marginTop: theme.spacing.xs,
  },
});
