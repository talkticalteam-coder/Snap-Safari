/**
 * Main Navigator
 * Bottom tab navigation for main app
 */

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from '@/types';
import { theme } from '@/theme';

// Import tab navigators
import CollectionStack from './CollectionStack';
import CameraStack from './CameraStack';
import ProfileStack from './ProfileStack';

// Tab bar icons (placeholder - use react-native-vector-icons in production)
const TabBarIcon: React.FC<{ focused: boolean; color: string; name: string }> = ({
  focused,
  color,
}) => {
  // TODO: Replace with actual icons
  return null;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

const MainNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.backgroundCard,
          borderTopColor: theme.colors.border,
          borderTopWidth: 1,
          height: theme.dimensions.tabBarHeight,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textMuted,
        tabBarLabelStyle: {
          fontSize: theme.fontSizes.xs,
          fontWeight: theme.fontWeights.medium,
        },
      }}
    >
      <Tab.Screen
        name="CollectionTab"
        component={CollectionStack}
        options={{
          tabBarLabel: 'Collection',
          tabBarIcon: ({ focused, color }) => (
            <TabBarIcon focused={focused} color={color} name="collection" />
          ),
        }}
      />
      <Tab.Screen
        name="CameraTab"
        component={CameraStack}
        options={{
          tabBarLabel: 'Camera',
          tabBarIcon: ({ focused, color }) => (
            <TabBarIcon focused={focused} color={color} name="camera" />
          ),
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileStack}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ focused, color }) => (
            <TabBarIcon focused={focused} color={color} name="profile" />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default MainNavigator;
