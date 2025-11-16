/**
 * API Request/Response Type Definitions
 */

import { Species, SpeciesCard, IdentificationResult } from './species';
import { User, UserProfile } from './user';

// Generic API response wrapper
export interface ApiResponse<T> {
  data: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// Identification API
export interface IdentifySpeciesRequest {
  imageBase64: string;
  location?: {
    latitude: number;
    longitude: number;
  };
  timestamp: string;
}

export interface IdentifySpeciesResponse {
  result: IdentificationResult;
  processingTime: number;
}

// Collection API
export interface GetCollectionRequest {
  userId: string;
  page?: number;
  pageSize?: number;
  sortBy?: 'capturedAt' | 'rarity' | 'name';
  filterByCategory?: string;
  filterByRarity?: string;
}

export interface AddToCollectionRequest {
  speciesId: string;
  photoUri: string;
  location?: {
    latitude: number;
    longitude: number;
  };
  capturedAt: string;
  confidenceScore: number;
}

// User API
export interface UpdateProfileRequest {
  displayName?: string;
  avatarUrl?: string;
}

export interface GetProfileResponse {
  profile: UserProfile;
}
