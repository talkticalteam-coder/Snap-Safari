/**
 * Card Reveal Screen
 * Animated reveal of newly captured species card
 */

import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { CameraStackParamList } from '@/types';
import { theme } from '@/theme';
import { SpeciesCard } from '@/components/cards';
import { Button, Badge } from '@/components/ui';

type CardRevealScreenProps = {
  navigation: NativeStackNavigationProp<CameraStackParamList, 'CardReveal'>;
  route: RouteProp<CameraStackParamList, 'CardReveal'>;
};

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const CardRevealScreen: React.FC<CardRevealScreenProps> = ({ navigation, route }) => {
  const { card, isNewSpecies } = route.params;
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animate card reveal
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleClose = () => {
    navigation.navigate('Camera');
  };

  const handleViewCollection = () => {
    // Navigate to collection tab
    navigation.getParent()?.navigate('CollectionTab');
  };

  return (
    <View style={styles.container}>
      <View style={styles.overlay} />

      {/* Content */}
      <View style={styles.content}>
        {/* Header */}
        <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
          {isNewSpecies ? (
            <>
              <Text style={styles.title}>New Species!</Text>
              <Text style={styles.subtitle}>Added to your collection</Text>
            </>
          ) : (
            <>
              <Text style={styles.title}>Duplicate Catch</Text>
              <Text style={styles.subtitle}>You already have this species</Text>
            </>
          )}
        </Animated.View>

        {/* Card Animation */}
        <Animated.View
          style={[
            styles.cardContainer,
            {
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <SpeciesCard card={card} size="large" />
        </Animated.View>

        {/* Actions */}
        <Animated.View style={[styles.actions, { opacity: fadeAnim }]}>
          {isNewSpecies && (
            <Badge
              label={`${card.species.rarity} RARITY!`}
              variant="rarity"
              rarity={card.species.rarity}
              style={styles.rarityBadge}
            />
          )}

          <Button
            title="View Collection"
            onPress={handleViewCollection}
            variant="primary"
            fullWidth
          />
          <Button
            title="Take Another Photo"
            onPress={handleClose}
            variant="outline"
            fullWidth
            style={styles.closeButton}
          />
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  header: {
    marginBottom: theme.spacing.xl,
    alignItems: 'center',
  },
  title: {
    fontSize: theme.fontSizes.xxxl,
    fontWeight: theme.fontWeights.extrabold,
    color: theme.colors.white,
    marginBottom: theme.spacing.xs,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: theme.fontSizes.lg,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  cardContainer: {
    marginBottom: theme.spacing.xl,
  },
  actions: {
    width: '100%',
    maxWidth: 300,
    alignItems: 'center',
  },
  rarityBadge: {
    marginBottom: theme.spacing.lg,
  },
  closeButton: {
    marginTop: theme.spacing.md,
  },
});

export default CardRevealScreen;
