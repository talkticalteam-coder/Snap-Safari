/**
 * Camera Screen
 * Wildlife photo capture with location tagging
 */

import React, { useRef, useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Camera, useCameraDevices, useCameraDevice } from 'react-native-vision-camera';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CameraStackParamList } from '@/types';
import { theme } from '@/theme';
import { LocationService } from '@/services';
import { useOffline } from '@/context/OfflineContext';

type CameraScreenProps = {
  navigation: NativeStackNavigationProp<CameraStackParamList, 'Camera'>;
};

const CameraScreen: React.FC<CameraScreenProps> = ({ navigation }) => {
  const camera = useRef<Camera>(null);
  const device = useCameraDevice('back');
  const { isConnected } = useOffline();
  const [hasPermission, setHasPermission] = useState(false);
  const [isTakingPhoto, setIsTakingPhoto] = useState(false);

  useEffect(() => {
    checkPermissions();
  }, []);

  const checkPermissions = async () => {
    const cameraPermission = await Camera.requestCameraPermission();
    const locationPermission = await LocationService.requestPermission();

    if (cameraPermission === 'granted') {
      setHasPermission(true);
    } else {
      Alert.alert(
        'Permission Required',
        'Camera access is required to photograph wildlife',
        [{ text: 'OK' }]
      );
    }
  };

  const handleTakePhoto = async () => {
    if (!camera.current || isTakingPhoto) return;

    try {
      setIsTakingPhoto(true);

      // Capture photo
      const photo = await camera.current.takePhoto({
        flash: 'off',
        qualityPrioritization: 'balanced',
      });

      // Get location
      const location = await LocationService.getCurrentLocation();

      // Navigate to processing screen
      navigation.navigate('ProcessingPhoto', {
        photoUri: `file://${photo.path}`,
        location: location || undefined,
      });
    } catch (error) {
      console.error('Photo capture error:', error);
      Alert.alert('Error', 'Failed to capture photo. Please try again.');
    } finally {
      setIsTakingPhoto(false);
    }
  };

  if (!hasPermission || !device) {
    return (
      <View style={styles.container}>
        <Text style={styles.permissionText}>
          {!hasPermission ? 'Camera permission required' : 'Camera not available'}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Camera
        ref={camera}
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={true}
        photo={true}
      />

      {/* Overlay UI */}
      <View style={styles.overlay}>
        {/* Top Info Bar */}
        <View style={styles.topBar}>
          <View style={styles.statusBadge}>
            <View
              style={[
                styles.statusDot,
                { backgroundColor: isConnected ? theme.colors.success : theme.colors.warning },
              ]}
            />
            <Text style={styles.statusText}>
              {isConnected ? 'Online' : 'Offline'}
            </Text>
          </View>
        </View>

        {/* Center Guide */}
        <View style={styles.centerGuide}>
          <View style={styles.guideBorder} />
          <Text style={styles.guideText}>Frame the animal in view</Text>
        </View>

        {/* Bottom Controls */}
        <View style={styles.bottomBar}>
          <View style={styles.captureContainer}>
            <TouchableOpacity
              style={[styles.captureButton, isTakingPhoto && styles.captureButtonDisabled]}
              onPress={handleTakePhoto}
              disabled={isTakingPhoto}
            >
              <View style={styles.captureButtonInner} />
            </TouchableOpacity>
          </View>
          <Text style={styles.hint}>
            {isConnected
              ? 'Tap to photograph wildlife'
              : 'Photos will be processed when back online'}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.black,
  },
  permissionText: {
    color: theme.colors.white,
    fontSize: theme.fontSizes.lg,
    textAlign: 'center',
    padding: theme.spacing.xl,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'space-between',
  },
  topBar: {
    padding: theme.spacing.md,
    paddingTop: theme.spacing.xl,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    alignSelf: 'flex-start',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: theme.spacing.xs,
  },
  statusText: {
    color: theme.colors.white,
    fontSize: theme.fontSizes.sm,
    fontWeight: theme.fontWeights.semibold,
  },
  centerGuide: {
    alignItems: 'center',
  },
  guideBorder: {
    width: 280,
    height: 280,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: theme.borderRadius.lg,
    borderStyle: 'dashed',
  },
  guideText: {
    color: theme.colors.white,
    fontSize: theme.fontSizes.sm,
    marginTop: theme.spacing.md,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
  },
  bottomBar: {
    padding: theme.spacing.xl,
    alignItems: 'center',
  },
  captureContainer: {
    marginBottom: theme.spacing.md,
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: theme.colors.white,
  },
  captureButtonDisabled: {
    opacity: 0.5,
  },
  captureButtonInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.white,
  },
  hint: {
    color: theme.colors.white,
    fontSize: theme.fontSizes.sm,
    textAlign: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
  },
});

export default CameraScreen;
