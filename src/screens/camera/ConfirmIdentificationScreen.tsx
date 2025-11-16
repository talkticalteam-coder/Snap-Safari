/**
 * Confirm Identification Screen
 * User confirms ambiguous AI identification
 */

import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { CameraStackParamList } from '@/types';
import { theme } from '@/theme';
import { Button, Badge } from '@/components/ui';

type ConfirmIdentificationScreenProps = {
  navigation: NativeStackNavigationProp<CameraStackParamList, 'ConfirmIdentification'>;
  route: RouteProp<CameraStackParamList, 'ConfirmIdentification'>;
};

const ConfirmIdentificationScreen: React.FC<ConfirmIdentificationScreenProps> = ({
  navigation,
  route,
}) => {
  const { result, photoUri } = route.params;
  const { suggestedSpecies, confidence, alternativeMatches } = result;

  const handleConfirm = async () => {
    // TODO: Add to collection
    navigation.navigate('Camera');
  };

  const handleReject = () => {
    navigation.navigate('Camera');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Is this correct?</Text>
        <Text style={styles.subtitle}>
          AI is {(confidence * 100).toFixed(0)}% confident
        </Text>

        {/* Suggested Species */}
        <View style={styles.speciesCard}>
          <Text style={styles.commonName}>{suggestedSpecies.commonName}</Text>
          <Text style={styles.scientificName}>{suggestedSpecies.scientificName}</Text>

          <View style={styles.badges}>
            <Badge label={suggestedSpecies.category} />
            <Badge
              label={suggestedSpecies.rarity}
              variant="rarity"
              rarity={suggestedSpecies.rarity}
            />
          </View>

          <Text style={styles.description}>{suggestedSpecies.description}</Text>
        </View>

        {/* Alternative Matches */}
        {alternativeMatches && alternativeMatches.length > 0 && (
          <View style={styles.alternativesSection}>
            <Text style={styles.alternativesTitle}>Could it be one of these?</Text>
            {alternativeMatches.map((match, index) => (
              <View key={index} style={styles.alternativeCard}>
                <View style={styles.alternativeInfo}>
                  <Text style={styles.alternativeName}>{match.species.commonName}</Text>
                  <Text style={styles.alternativeConfidence}>
                    {(match.confidence * 100).toFixed(0)}% match
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Actions */}
        <View style={styles.actions}>
          <Button
            title="Yes, That's It!"
            onPress={handleConfirm}
            variant="primary"
            fullWidth
          />
          <Button
            title="No, Try Again"
            onPress={handleReject}
            variant="outline"
            fullWidth
            style={styles.rejectButton}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.md,
  },
  title: {
    fontSize: theme.fontSizes.xxl,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    fontSize: theme.fontSizes.md,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginBottom: theme.spacing.xl,
  },
  speciesCard: {
    backgroundColor: theme.colors.backgroundCard,
    borderRadius: theme.cardSpacing.borderRadius,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  commonName: {
    fontSize: theme.fontSizes.xl,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  scientificName: {
    fontSize: theme.fontSizes.md,
    fontStyle: 'italic',
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.md,
  },
  badges: {
    flexDirection: 'row',
    gap: theme.spacing.xs,
    marginBottom: theme.spacing.md,
  },
  description: {
    fontSize: theme.fontSizes.sm,
    color: theme.colors.textSecondary,
    lineHeight: theme.fontSizes.sm * 1.5,
  },
  alternativesSection: {
    marginBottom: theme.spacing.xl,
  },
  alternativesTitle: {
    fontSize: theme.fontSizes.md,
    fontWeight: theme.fontWeights.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  alternativeCard: {
    backgroundColor: theme.colors.backgroundCard,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  alternativeInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  alternativeName: {
    fontSize: theme.fontSizes.md,
    color: theme.colors.text,
  },
  alternativeConfidence: {
    fontSize: theme.fontSizes.sm,
    color: theme.colors.textSecondary,
  },
  actions: {
    gap: theme.spacing.md,
  },
  rejectButton: {
    marginTop: theme.spacing.sm,
  },
});

export default ConfirmIdentificationScreen;
