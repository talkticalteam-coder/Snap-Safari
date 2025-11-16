/**
 * Collection Stack Navigator
 * Navigation for collection and card detail screens
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CollectionStackParamList } from '@/types';
import { theme } from '@/theme';

import CollectionScreen from '@/screens/collection/CollectionScreen';
import CardDetailScreen from '@/screens/collection/CardDetailScreen';

const Stack = createNativeStackNavigator<CollectionStackParamList>();

const CollectionStack: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.backgroundCard,
        },
        headerTintColor: theme.colors.text,
        headerTitleStyle: {
          fontSize: theme.fontSizes.lg,
          fontWeight: theme.fontWeights.bold,
        },
        contentStyle: { backgroundColor: theme.colors.background },
      }}
    >
      <Stack.Screen
        name="Collection"
        component={CollectionScreen}
        options={{
          headerShown: false, // Custom header in screen
        }}
      />
      <Stack.Screen
        name="CardDetail"
        component={CardDetailScreen}
        options={{
          title: 'Species Details',
          presentation: 'modal',
        }}
      />
    </Stack.Navigator>
  );
};

export default CollectionStack;
