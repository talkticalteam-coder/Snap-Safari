/**
 * Offline Queue and Sync Type Definitions
 */

export enum QueueItemStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
}

export enum QueueItemType {
  PHOTO_IDENTIFICATION = 'PHOTO_IDENTIFICATION',
  CARD_SYNC = 'CARD_SYNC',
}

export interface QueueItem {
  id: string;
  type: QueueItemType;
  status: QueueItemStatus;
  data: PhotoIdentificationQueueData | CardSyncQueueData;
  createdAt: string;
  processedAt?: string;
  error?: string;
  retryCount: number;
  maxRetries: number;
}

export interface PhotoIdentificationQueueData {
  photoUri: string; // Local file URI
  location?: {
    latitude: number;
    longitude: number;
  };
  timestamp: string;
}

export interface CardSyncQueueData {
  speciesId: string;
  photoUri: string;
  location?: {
    latitude: number;
    longitude: number;
  };
  capturedAt: string;
  confidenceScore: number;
}

export interface OfflineState {
  isConnected: boolean;
  queuedItems: QueueItem[];
  isSyncing: boolean;
}
