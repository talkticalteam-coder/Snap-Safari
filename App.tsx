/**
 * Snap Safari - Main App Component
 * Handles app initialization, auth state, and root navigation
 */

import React, { useEffect, useState } from 'react';
import { StatusBar, LogBox } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';

import { AuthProvider, useAuth } from '@/context/AuthContext';
import { CollectionProvider } from '@/context/CollectionContext';
import { OfflineProvider } from '@/context/OfflineContext';
import AuthNavigator from '@/navigation/AuthNavigator';
import MainNavigator from '@/navigation/MainNavigator';
import LoadingScreen from '@/screens/LoadingScreen';
import { initializeServices } from '@/services';
import { theme } from '@/theme';

// Ignore specific warnings for development
LogBox.ignoreLogs(['VirtualizedLists should never be nested']);

const AppContent: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  return user ? <MainNavigator /> : <AuthNavigator />;
};

const App: React.FC = () => {
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // Initialize all services (Supabase, AsyncStorage, etc.)
    initializeServices()
      .then(() => {
        setIsInitialized(true);
      })
      .catch((error) => {
        console.error('Failed to initialize services:', error);
        // Still set as initialized to show error UI rather than hanging
        setIsInitialized(true);
      });
  }, []);

  if (!isInitialized) {
    return <LoadingScreen />;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AuthProvider>
          <OfflineProvider>
            <CollectionProvider>
              <NavigationContainer>
                <StatusBar
                  barStyle="light-content"
                  backgroundColor={theme.colors.background}
                />
                <AppContent />
              </NavigationContainer>
            </CollectionProvider>
          </OfflineProvider>
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default App;
