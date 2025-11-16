/**
 * Collection Service
 * Manages user's species card collection
 */

import { supabase, Tables, Buckets } from '../supabase';
import { SpeciesCard, CardCollectionStats, AddToCollectionRequest } from '@/types';
import { SpeciesService } from './species.service';

export class CollectionService {
  /**
   * Get user's complete collection
   */
  static async getUserCollection(userId: string): Promise<SpeciesCard[]> {
    const { data, error } = await supabase
      .from(Tables.SPECIES_CARDS)
      .select(
        `
        *,
        species:species_id (*)
      `
      )
      .eq('user_id', userId)
      .order('captured_at', { ascending: false });

    if (error) {
      throw new Error('Failed to fetch collection');
    }

    return (data || []).map(this.mapCardFromDatabase);
  }

  /**
   * Get collection statistics
   */
  static async getCollectionStats(userId: string): Promise<CardCollectionStats> {
    const cards = await this.getUserCollection(userId);

    const rarityBreakdown = cards.reduce(
      (acc, card) => {
        acc[card.species.rarity] = (acc[card.species.rarity] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );

    const categoryBreakdown = cards.reduce(
      (acc, card) => {
        acc[card.species.category] = (acc[card.species.category] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );

    // Get total available species to calculate completion percentage
    const { count: totalSpecies } = await supabase
      .from(Tables.SPECIES)
      .select('*', { count: 'exact', head: true });

    const uniqueSpeciesIds = new Set(cards.map((card) => card.speciesId));

    return {
      totalCards: cards.length,
      totalSpecies: uniqueSpeciesIds.size,
      rarityBreakdown: rarityBreakdown as any,
      categoryBreakdown: categoryBreakdown as any,
      completionPercentage: totalSpecies
        ? (uniqueSpeciesIds.size / totalSpecies) * 100
        : 0,
    };
  }

  /**
   * Add new card to user's collection
   */
  static async addToCollection(
    userId: string,
    request: AddToCollectionRequest
  ): Promise<SpeciesCard> {
    // Upload user photo to storage
    let userPhotoUrl: string | undefined;
    if (request.photoUri) {
      userPhotoUrl = await this.uploadUserPhoto(userId, request.photoUri);
    }

    // Check if species is out of range (bonus badge logic)
    const species = await SpeciesService.getSpeciesById(request.speciesId);
    const isOutOfRange = this.checkIfOutOfRange(species, request.location);

    // Insert card record
    const { data, error } = await supabase
      .from(Tables.SPECIES_CARDS)
      .insert({
        user_id: userId,
        species_id: request.speciesId,
        captured_at: request.capturedAt,
        location: request.location
          ? {
              latitude: request.location.latitude,
              longitude: request.location.longitude,
            }
          : null,
        user_photo_url: userPhotoUrl,
        is_out_of_range: isOutOfRange,
        confidence_score: request.confidenceScore,
        created_at: new Date().toISOString(),
      })
      .select(
        `
        *,
        species:species_id (*)
      `
      )
      .single();

    if (error || !data) {
      throw new Error('Failed to add card to collection');
    }

    return this.mapCardFromDatabase(data);
  }

  /**
   * Get single card by ID
   */
  static async getCardById(cardId: string): Promise<SpeciesCard | null> {
    const { data, error } = await supabase
      .from(Tables.SPECIES_CARDS)
      .select(
        `
        *,
        species:species_id (*)
      `
      )
      .eq('id', cardId)
      .single();

    if (error || !data) {
      return null;
    }

    return this.mapCardFromDatabase(data);
  }

  /**
   * Check if user already has this species
   */
  static async hasSpecies(userId: string, speciesId: string): Promise<boolean> {
    const { data, error } = await supabase
      .from(Tables.SPECIES_CARDS)
      .select('id')
      .eq('user_id', userId)
      .eq('species_id', speciesId)
      .limit(1);

    return !error && data && data.length > 0;
  }

  /**
   * Upload user photo to Supabase storage
   */
  private static async uploadUserPhoto(userId: string, photoUri: string): Promise<string> {
    // TODO: Implement actual file upload
    // For now, return placeholder
    const fileName = `${userId}/${Date.now()}.jpg`;
    return `${Buckets.USER_PHOTOS}/${fileName}`;
  }

  /**
   * Check if species is photographed outside its native range
   */
  private static checkIfOutOfRange(
    species: any,
    location?: { latitude: number; longitude: number }
  ): boolean {
    // TODO: Implement actual geographic range checking
    // For MVP, always return false
    return false;
  }

  /**
   * Map database card record to SpeciesCard type
   */
  private static mapCardFromDatabase(data: any): SpeciesCard {
    return {
      id: data.id,
      userId: data.user_id,
      speciesId: data.species_id,
      species: SpeciesService['mapSpeciesFromDatabase'](data.species),
      capturedAt: data.captured_at,
      location: data.location,
      userPhotoUrl: data.user_photo_url,
      isOutOfRange: data.is_out_of_range,
      confidenceScore: data.confidence_score,
      createdAt: data.created_at,
    };
  }
}
