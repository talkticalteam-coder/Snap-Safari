/**
 * Services Index
 * Central export for all service modules
 */

import { supabase } from './supabase';

export { supabase, Tables, Buckets } from './supabase';
export { AuthService } from './api/auth.service';
export { SpeciesService } from './api/species.service';
export { CollectionService } from './api/collection.service';
export { StorageService } from './storage.service';
export { LocationService } from './location.service';

/**
 * Initialize all services
 * Called on app startup
 */
export async function initializeServices(): Promise<void> {
  try {
    // Test Supabase connection
    const { error } = await supabase.from('species').select('count').limit(1);
    if (error) {
      console.warn('Supabase connection warning:', error.message);
    }

    console.log('Services initialized successfully');
  } catch (error) {
    console.error('Service initialization error:', error);
    throw error;
  }
}
