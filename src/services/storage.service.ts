/**
 * Local Storage Service
 * Handles AsyncStorage operations for offline queue and app state
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { QueueItem } from '@/types';

const KEYS = {
  QUEUE: '@snap_safari:queue',
  USER_PREFS: '@snap_safari:user_prefs',
  CACHED_COLLECTION: '@snap_safari:cached_collection',
} as const;

export class StorageService {
  /**
   * Queue operations for offline sync
   */
  static async getQueue(): Promise<QueueItem[]> {
    try {
      const data = await AsyncStorage.getItem(KEYS.QUEUE);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to read queue:', error);
      return [];
    }
  }

  static async addToQueue(item: QueueItem): Promise<void> {
    try {
      const queue = await this.getQueue();
      queue.push(item);
      await AsyncStorage.setItem(KEYS.QUEUE, JSON.stringify(queue));
    } catch (error) {
      console.error('Failed to add to queue:', error);
      throw error;
    }
  }

  static async updateQueueItem(itemId: string, updates: Partial<QueueItem>): Promise<void> {
    try {
      const queue = await this.getQueue();
      const index = queue.findIndex((item) => item.id === itemId);
      if (index !== -1) {
        queue[index] = { ...queue[index], ...updates };
        await AsyncStorage.setItem(KEYS.QUEUE, JSON.stringify(queue));
      }
    } catch (error) {
      console.error('Failed to update queue item:', error);
      throw error;
    }
  }

  static async removeFromQueue(itemId: string): Promise<void> {
    try {
      const queue = await this.getQueue();
      const filtered = queue.filter((item) => item.id !== itemId);
      await AsyncStorage.setItem(KEYS.QUEUE, JSON.stringify(filtered));
    } catch (error) {
      console.error('Failed to remove from queue:', error);
      throw error;
    }
  }

  static async clearQueue(): Promise<void> {
    try {
      await AsyncStorage.removeItem(KEYS.QUEUE);
    } catch (error) {
      console.error('Failed to clear queue:', error);
      throw error;
    }
  }

  /**
   * User preferences
   */
  static async getUserPrefs(): Promise<Record<string, any>> {
    try {
      const data = await AsyncStorage.getItem(KEYS.USER_PREFS);
      return data ? JSON.parse(data) : {};
    } catch (error) {
      console.error('Failed to read user prefs:', error);
      return {};
    }
  }

  static async setUserPref(key: string, value: any): Promise<void> {
    try {
      const prefs = await this.getUserPrefs();
      prefs[key] = value;
      await AsyncStorage.setItem(KEYS.USER_PREFS, JSON.stringify(prefs));
    } catch (error) {
      console.error('Failed to set user pref:', error);
      throw error;
    }
  }

  /**
   * Clear all app data
   */
  static async clearAll(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Failed to clear storage:', error);
      throw error;
    }
  }
}
