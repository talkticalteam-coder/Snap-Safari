/**
 * Navigation Type Definitions
 * Strongly typed navigation for React Navigation
 */

import { NavigatorScreenParams } from '@react-navigation/native';
import { SpeciesCard, IdentificationResult } from './species';

// Auth Stack
export type AuthStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Signup: undefined;
  ForgotPassword: undefined;
};

// Main Tab Navigator
export type MainTabParamList = {
  CollectionTab: undefined;
  CameraTab: undefined;
  ProfileTab: undefined;
};

// Collection Stack
export type CollectionStackParamList = {
  Collection: undefined;
  CardDetail: {
    cardId: string;
    card: SpeciesCard;
  };
};

// Camera Stack
export type CameraStackParamList = {
  Camera: undefined;
  ProcessingPhoto: {
    photoUri: string;
    location?: {
      latitude: number;
      longitude: number;
    };
  };
  ConfirmIdentification: {
    result: IdentificationResult;
    photoUri: string;
  };
  CardReveal: {
    card: SpeciesCard;
    isNewSpecies: boolean;
  };
};

// Profile Stack
export type ProfileStackParamList = {
  Profile: undefined;
  Settings: undefined;
  Achievements: undefined;
};

// Root Stack (for modals, etc.)
export type RootStackParamList = {
  Main: NavigatorScreenParams<MainTabParamList>;
  Auth: NavigatorScreenParams<AuthStackParamList>;
};

// Helper types for navigation props
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
