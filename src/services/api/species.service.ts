/**
 * Species Service
 * Handles species data and AI identification via OpenAI
 */

import axios from 'axios';
import { supabase, Tables } from '../supabase';
import {
  Species,
  SpeciesCard,
  IdentificationResult,
  IdentifySpeciesRequest,
  AnimalCategory,
} from '@/types';

// TODO: Replace with actual OpenAI API key from .env
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || 'your-openai-key';
const IDENTIFICATION_CONFIDENCE_THRESHOLD = 0.75;

export class SpeciesService {
  /**
   * Identify species from photo using OpenAI Vision API
   */
  static async identifySpecies(
    request: IdentifySpeciesRequest
  ): Promise<IdentificationResult> {
    try {
      // Prepare OpenAI prompt with location context
      const locationContext = request.location
        ? `The photo was taken at coordinates: ${request.location.latitude}, ${request.location.longitude}. `
        : '';

      const prompt = `${locationContext}Identify the exact species of the animal in this photo.
      Only identify mammals, birds, or reptiles.
      Provide the scientific name and common name.
      Rate your confidence from 0-1.
      Format: {"scientificName": "Genus species", "commonName": "Common Name", "category": "MAMMAL|BIRD|REPTILE", "confidence": 0.95}`;

      // Call OpenAI Vision API
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-4o',
          messages: [
            {
              role: 'user',
              content: [
                { type: 'text', text: prompt },
                {
                  type: 'image_url',
                  image_url: {
                    url: `data:image/jpeg;base64,${request.imageBase64}`,
                  },
                },
              ],
            },
          ],
          max_tokens: 300,
        },
        {
          headers: {
            Authorization: `Bearer ${OPENAI_API_KEY}`,
            'Content-Type': 'application/json',
          },
        }
      );

      // Parse OpenAI response
      const aiResult = JSON.parse(response.data.choices[0].message.content);
      const confidence = aiResult.confidence || 0;

      // Look up species in database
      const species = await this.findOrCreateSpecies({
        scientificName: aiResult.scientificName,
        commonName: aiResult.commonName,
        category: aiResult.category,
      });

      // Determine if user confirmation needed
      const needsConfirmation = confidence < IDENTIFICATION_CONFIDENCE_THRESHOLD;

      return {
        speciesId: species.id,
        confidence,
        needsConfirmation,
        suggestedSpecies: species,
      };
    } catch (error) {
      console.error('Species identification failed:', error);
      throw new Error('Failed to identify species. Please try again.');
    }
  }

  /**
   * Get species by ID
   */
  static async getSpeciesById(speciesId: string): Promise<Species | null> {
    const { data, error } = await supabase
      .from(Tables.SPECIES)
      .select('*')
      .eq('id', speciesId)
      .single();

    if (error || !data) {
      return null;
    }

    return this.mapSpeciesFromDatabase(data);
  }

  /**
   * Search species by name
   */
  static async searchSpecies(query: string): Promise<Species[]> {
    const { data, error } = await supabase
      .from(Tables.SPECIES)
      .select('*')
      .or(`common_name.ilike.%${query}%,scientific_name.ilike.%${query}%`)
      .limit(20);

    if (error || !data) {
      return [];
    }

    return data.map(this.mapSpeciesFromDatabase);
  }

  /**
   * Find existing species or create new entry (for identified species not in DB)
   */
  private static async findOrCreateSpecies(params: {
    scientificName: string;
    commonName: string;
    category: AnimalCategory;
  }): Promise<Species> {
    // Try to find existing species
    const { data: existing } = await supabase
      .from(Tables.SPECIES)
      .select('*')
      .eq('scientific_name', params.scientificName)
      .single();

    if (existing) {
      return this.mapSpeciesFromDatabase(existing);
    }

    // Create new species entry with placeholder data
    // TODO: In production, trigger background job to populate full species data
    const { data: newSpecies, error } = await supabase
      .from(Tables.SPECIES)
      .insert({
        scientific_name: params.scientificName,
        common_name: params.commonName,
        category: params.category,
        rarity: 'COMMON', // Default until proper data available
        danger_score: 1, // Default safe
        habitat: 'Various', // Placeholder
        fun_fact: 'Species data being updated...', // Placeholder
        description: 'Full description coming soon...', // Placeholder
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error || !newSpecies) {
      throw new Error('Failed to create species entry');
    }

    return this.mapSpeciesFromDatabase(newSpecies);
  }

  /**
   * Map database species record to Species type
   */
  private static mapSpeciesFromDatabase(data: any): Species {
    return {
      id: data.id,
      scientificName: data.scientific_name,
      commonName: data.common_name,
      category: data.category,
      rarity: data.rarity,
      dangerScore: data.danger_score,
      habitat: data.habitat,
      funFact: data.fun_fact,
      description: data.description,
      imageUrl: data.image_url,
      geographicRange: data.geographic_range || [],
      conservationStatus: data.conservation_status,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    };
  }
}
