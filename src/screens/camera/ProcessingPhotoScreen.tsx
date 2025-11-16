/**
 * Processing Photo Screen
 * AI identification in progress
 */

import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, ActivityIndicator } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { CameraStackParamList, QueueItemType } from '@/types';
import { theme } from '@/theme';
import { SpeciesService } from '@/services';
import { useOffline } from '@/context/OfflineContext';
import RNFS from 'react-native-fs'; // For reading image file

type ProcessingPhotoScreenProps = {
  navigation: NativeStackNavigationProp<CameraStackParamList, 'ProcessingPhoto'>;
  route: RouteProp<CameraStackParamList, 'ProcessingPhoto'>;
};

const ProcessingPhotoScreen: React.FC<ProcessingPhotoScreenProps> = ({
  navigation,
  route,
}) => {
  const { photoUri, location } = route.params;
  const { isConnected, addToQueue } = useOffline();
  const [status, setStatus] = useState('Analyzing photo...');

  useEffect(() => {
    processPhoto();
  }, []);

  const processPhoto = async () => {
    try {
      if (!isConnected) {
        // Queue for later processing
        setStatus('Offline - Queuing for sync...');
        await addToQueue({
          type: QueueItemType.PHOTO_IDENTIFICATION,
          data: {
            photoUri,
            location,
            timestamp: new Date().toISOString(),
          },
          maxRetries: 3,
        });

        setTimeout(() => {
          navigation.navigate('Camera');
        }, 2000);
        return;
      }

      // Read image file and convert to base64
      setStatus('Reading image...');
      const imageBase64 = await RNFS.readFile(photoUri, 'base64');

      // Call AI identification
      setStatus('Identifying species...');
      const result = await SpeciesService.identifySpecies({
        imageBase64,
        location,
        timestamp: new Date().toISOString(),
      });

      // Navigate based on confidence
      if (result.needsConfirmation) {
        navigation.replace('ConfirmIdentification', {
          result,
          photoUri,
        });
      } else {
        // High confidence - show card reveal directly
        // Note: Would need to add card to collection first
        setStatus('Identification complete!');
        setTimeout(() => {
          navigation.navigate('Camera');
        }, 1000);
      }
    } catch (error) {
      console.error('Processing error:', error);
      setStatus('Failed to identify. Please try again.');
      setTimeout(() => {
        navigation.navigate('Camera');
      }, 2000);
    }
  };

  return (
    <View style={styles.container}>
      {/* Photo Preview */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: photoUri }} style={styles.image} resizeMode="cover" />
        <View style={styles.overlay} />
      </View>

      {/* Processing Indicator */}
      <View style={styles.statusContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={styles.statusText}>{status}</Text>
        {!isConnected && (
          <Text style={styles.offlineText}>
            Photo will be identified when back online
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  imageContainer: {
    flex: 1,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  statusContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: theme.colors.backgroundCard,
    padding: theme.spacing.xl,
    alignItems: 'center',
    borderTopLeftRadius: theme.cardSpacing.borderRadiusLarge,
    borderTopRightRadius: theme.cardSpacing.borderRadiusLarge,
  },
  statusText: {
    fontSize: theme.fontSizes.lg,
    fontWeight: theme.fontWeights.semibold,
    color: theme.colors.text,
    marginTop: theme.spacing.md,
    textAlign: 'center',
  },
  offlineText: {
    fontSize: theme.fontSizes.sm,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.sm,
    textAlign: 'center',
  },
});

export default ProcessingPhotoScreen;
