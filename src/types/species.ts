/**
 * Species and Card Type Definitions
 * Core data structures for wildlife species and collectible cards
 */

export enum RarityTier {
  COMMON = 'COMMON',
  UNCOMMON = 'UNCOMMON',
  RARE = 'RARE',
  EPIC = 'EPIC',
  LEGENDARY = 'LEGENDARY',
}

export enum AnimalCategory {
  MAMMAL = 'MAMMAL',
  BIRD = 'BIRD',
  REPTILE = 'REPTILE',
}

export interface Species {
  id: string;
  scientificName: string;
  commonName: string;
  category: AnimalCategory;
  rarity: RarityTier;
  dangerScore: number; // 1-10
  habitat: string;
  funFact: string;
  description: string;
  imageUrl: string; // Standard reference image URL
  geographicRange: string[];
  conservationStatus?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SpeciesCard {
  id: string;
  userId: string;
  speciesId: string;
  species: Species; // Populated species data
  capturedAt: string; // ISO timestamp
  location?: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  userPhotoUrl?: string; // User's actual photo (optional to display)
  isOutOfRange: boolean; // Bonus badge for species outside native habitat
  confidenceScore: number; // AI identification confidence (0-1)
  createdAt: string;
}

export interface CardCollectionStats {
  totalCards: number;
  totalSpecies: number;
  rarityBreakdown: Record<RarityTier, number>;
  categoryBreakdown: Record<AnimalCategory, number>;
  completionPercentage: number;
}

// For identification results
export interface IdentificationResult {
  speciesId: string;
  confidence: number;
  needsConfirmation: boolean; // true if confidence < threshold
  suggestedSpecies: Species;
  alternativeMatches?: Array<{
    speciesId: string;
    species: Species;
    confidence: number;
  }>;
}
