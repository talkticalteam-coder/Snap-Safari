/**
 * Authentication Service
 * Handles all auth operations via Supabase
 */

import { supabase, Tables } from '../supabase';
import { User, LoginCredentials, SignupCredentials } from '@/types';

export class AuthService {
  /**
   * Sign up new user with email and password
   */
  static async signUp(credentials: SignupCredentials): Promise<User> {
    const { email, password, displayName } = credentials;

    // Create auth user
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (authError || !authData.user) {
      throw new Error(authError?.message || 'Failed to create account');
    }

    // Create user profile
    const { data: userData, error: userError } = await supabase
      .from(Tables.USERS)
      .insert({
        id: authData.user.id,
        email,
        display_name: displayName || null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (userError || !userData) {
      throw new Error(userError?.message || 'Failed to create user profile');
    }

    return this.mapUserFromDatabase(userData);
  }

  /**
   * Sign in existing user
   */
  static async signIn(credentials: LoginCredentials): Promise<User> {
    const { email, password } = credentials;

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.user) {
      throw new Error(error?.message || 'Failed to sign in');
    }

    // Fetch user profile
    const { data: userData, error: userError } = await supabase
      .from(Tables.USERS)
      .select('*')
      .eq('id', data.user.id)
      .single();

    if (userError || !userData) {
      throw new Error('Failed to fetch user profile');
    }

    return this.mapUserFromDatabase(userData);
  }

  /**
   * Sign out current user
   */
  static async signOut(): Promise<void> {
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw new Error(error.message);
    }
  }

  /**
   * Get current authenticated user
   */
  static async getCurrentUser(): Promise<User | null> {
    const {
      data: { user: authUser },
    } = await supabase.auth.getUser();

    if (!authUser) {
      return null;
    }

    const { data: userData, error } = await supabase
      .from(Tables.USERS)
      .select('*')
      .eq('id', authUser.id)
      .single();

    if (error || !userData) {
      return null;
    }

    return this.mapUserFromDatabase(userData);
  }

  /**
   * Reset password via email
   */
  static async resetPassword(email: string): Promise<void> {
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    if (error) {
      throw new Error(error.message);
    }
  }

  /**
   * Update user profile
   */
  static async updateProfile(userId: string, updates: Partial<User>): Promise<User> {
    const { data, error } = await supabase
      .from(Tables.USERS)
      .update({
        display_name: updates.displayName,
        avatar_url: updates.avatarUrl,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId)
      .select()
      .single();

    if (error || !data) {
      throw new Error(error?.message || 'Failed to update profile');
    }

    return this.mapUserFromDatabase(data);
  }

  /**
   * Map database user record to User type
   */
  private static mapUserFromDatabase(data: any): User {
    return {
      id: data.id,
      email: data.email,
      displayName: data.display_name,
      avatarUrl: data.avatar_url,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    };
  }
}
