/**
 * Supabase Configuration
 * Backend and database service initialization
 */

import { createClient, SupabaseClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

// TODO: Replace with actual Supabase credentials from .env
const SUPABASE_URL = process.env.SUPABASE_URL || 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || 'your-anon-key';

// Initialize Supabase client with AsyncStorage for session persistence
export const supabase: SupabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

/**
 * Database table names (matches Supabase schema)
 */
export const Tables = {
  USERS: 'users',
  SPECIES: 'species',
  SPECIES_CARDS: 'species_cards',
  ACHIEVEMENTS: 'achievements',
  USER_ACHIEVEMENTS: 'user_achievements',
} as const;

/**
 * Storage bucket names
 */
export const Buckets = {
  USER_PHOTOS: 'user-photos',
  SPECIES_IMAGES: 'species-images',
} as const;
