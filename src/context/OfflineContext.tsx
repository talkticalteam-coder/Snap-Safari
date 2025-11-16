/**
 * Offline Context
 * Manages offline queue and network connectivity
 */

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import NetInfo from '@react-native-community/netinfo';
import { QueueItem, QueueItemStatus, QueueItemType } from '@/types';
import { StorageService, SpeciesService, CollectionService } from '@/services';
import { useAuth } from './AuthContext';
import { useCollection } from './CollectionContext';

interface OfflineContextValue {
  isConnected: boolean;
  queuedItems: QueueItem[];
  isSyncing: boolean;
  addToQueue: (item: Omit<QueueItem, 'id' | 'createdAt' | 'status' | 'retryCount'>) => Promise<void>;
  processQueue: () => Promise<void>;
}

const OfflineContext = createContext<OfflineContextValue | undefined>(undefined);

export const OfflineProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const { addCard } = useCollection();
  const [isConnected, setIsConnected] = useState(true);
  const [queuedItems, setQueuedItems] = useState<QueueItem[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);

  // Monitor network connectivity
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      const connected = state.isConnected && state.isInternetReachable !== false;
      setIsConnected(connected);

      // Auto-process queue when connection restored
      if (connected && queuedItems.length > 0 && !isSyncing) {
        processQueue();
      }
    });

    return () => unsubscribe();
  }, [queuedItems, isSyncing]);

  // Load queue from storage on mount
  useEffect(() => {
    loadQueue();
  }, []);

  const loadQueue = async () => {
    const queue = await StorageService.getQueue();
    setQueuedItems(queue);
  };

  const addToQueue = async (
    item: Omit<QueueItem, 'id' | 'createdAt' | 'status' | 'retryCount'>
  ) => {
    const queueItem: QueueItem = {
      ...item,
      id: `queue_${Date.now()}_${Math.random()}`,
      status: QueueItemStatus.PENDING,
      createdAt: new Date().toISOString(),
      retryCount: 0,
    };

    await StorageService.addToQueue(queueItem);
    setQueuedItems((prev) => [...prev, queueItem]);

    // Try to process immediately if online
    if (isConnected && !isSyncing) {
      processQueue();
    }
  };

  const processQueue = async () => {
    if (!user || isSyncing) return;

    setIsSyncing(true);

    try {
      const queue = await StorageService.getQueue();
      const pendingItems = queue.filter((item) => item.status === QueueItemStatus.PENDING);

      for (const item of pendingItems) {
        try {
          await processQueueItem(item);
          await StorageService.removeFromQueue(item.id);
        } catch (error) {
          console.error('Failed to process queue item:', item.id, error);

          // Update retry count
          const updatedItem = {
            ...item,
            retryCount: item.retryCount + 1,
            status:
              item.retryCount + 1 >= item.maxRetries
                ? QueueItemStatus.FAILED
                : QueueItemStatus.PENDING,
            error: error instanceof Error ? error.message : 'Unknown error',
          };

          await StorageService.updateQueueItem(item.id, updatedItem);
        }
      }

      // Reload queue after processing
      await loadQueue();
    } finally {
      setIsSyncing(false);
    }
  };

  const processQueueItem = async (item: QueueItem) => {
    if (!user) throw new Error('User not authenticated');

    switch (item.type) {
      case QueueItemType.PHOTO_IDENTIFICATION: {
        const data = item.data as any;
        // TODO: Read photo from local file and convert to base64
        const imageBase64 = ''; // Placeholder

        const result = await SpeciesService.identifySpecies({
          imageBase64,
          location: data.location,
          timestamp: data.timestamp,
        });

        // Add to collection after successful identification
        const card = await CollectionService.addToCollection(user.id, {
          speciesId: result.speciesId,
          photoUri: data.photoUri,
          location: data.location,
          capturedAt: data.timestamp,
          confidenceScore: result.confidence,
        });

        addCard(card);
        break;
      }

      case QueueItemType.CARD_SYNC: {
        const data = item.data as any;
        const card = await CollectionService.addToCollection(user.id, data);
        addCard(card);
        break;
      }

      default:
        throw new Error(`Unknown queue item type: ${item.type}`);
    }
  };

  return (
    <OfflineContext.Provider
      value={{
        isConnected,
        queuedItems,
        isSyncing,
        addToQueue,
        processQueue,
      }}
    >
      {children}
    </OfflineContext.Provider>
  );
};

export const useOffline = (): OfflineContextValue => {
  const context = useContext(OfflineContext);
  if (!context) {
    throw new Error('useOffline must be used within OfflineProvider');
  }
  return context;
};
