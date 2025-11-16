/**
 * Camera Stack Navigator
 * Navigation for camera, processing, and card reveal flow
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CameraStackParamList } from '@/types';
import { theme } from '@/theme';

import CameraScreen from '@/screens/camera/CameraScreen';
import ProcessingPhotoScreen from '@/screens/camera/ProcessingPhotoScreen';
import ConfirmIdentificationScreen from '@/screens/camera/ConfirmIdentificationScreen';
import CardRevealScreen from '@/screens/camera/CardRevealScreen';

const Stack = createNativeStackNavigator<CameraStackParamList>();

const CameraStack: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.colors.background },
        animation: 'fade',
      }}
    >
      <Stack.Screen name="Camera" component={CameraScreen} />
      <Stack.Screen
        name="ProcessingPhoto"
        component={ProcessingPhotoScreen}
        options={{
          gestureEnabled: false, // Prevent back during processing
        }}
      />
      <Stack.Screen name="ConfirmIdentification" component={ConfirmIdentificationScreen} />
      <Stack.Screen
        name="CardReveal"
        component={CardRevealScreen}
        options={{
          presentation: 'transparentModal',
        }}
      />
    </Stack.Navigator>
  );
};

export default CameraStack;
