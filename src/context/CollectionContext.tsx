/**
 * Collection Context
 * Manages user's species collection state
 */

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { SpeciesCard, CardCollectionStats } from '@/types';
import { CollectionService } from '@/services';
import { useAuth } from './AuthContext';

interface CollectionContextValue {
  collection: SpeciesCard[];
  stats: CardCollectionStats | null;
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  refreshCollection: () => Promise<void>;
  addCard: (card: SpeciesCard) => void;
  hasSpecies: (speciesId: string) => boolean;
}

const CollectionContext = createContext<CollectionContextValue | undefined>(undefined);

export const CollectionProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [collection, setCollection] = useState<SpeciesCard[]>([]);
  const [stats, setStats] = useState<CardCollectionStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load collection when user signs in
  useEffect(() => {
    if (user) {
      loadCollection();
    } else {
      // Clear collection when user signs out
      setCollection([]);
      setStats(null);
      setLoading(false);
    }
  }, [user]);

  const loadCollection = async (isRefresh = false) => {
    if (!user) return;

    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      const [collectionData, statsData] = await Promise.all([
        CollectionService.getUserCollection(user.id),
        CollectionService.getCollectionStats(user.id),
      ]);

      setCollection(collectionData);
      setStats(statsData);
    } catch (err: any) {
      console.error('Failed to load collection:', err);
      setError(err.message || 'Failed to load collection');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const refreshCollection = async () => {
    await loadCollection(true);
  };

  const addCard = (card: SpeciesCard) => {
    // Optimistically add card to collection
    setCollection((prev) => [card, ...prev]);

    // Update stats
    if (stats) {
      const isNewSpecies = !collection.some((c) => c.speciesId === card.speciesId);
      setStats({
        ...stats,
        totalCards: stats.totalCards + 1,
        totalSpecies: isNewSpecies ? stats.totalSpecies + 1 : stats.totalSpecies,
        rarityBreakdown: {
          ...stats.rarityBreakdown,
          [card.species.rarity]:
            (stats.rarityBreakdown[card.species.rarity] || 0) + 1,
        },
        categoryBreakdown: {
          ...stats.categoryBreakdown,
          [card.species.category]:
            (stats.categoryBreakdown[card.species.category] || 0) + 1,
        },
      });
    }
  };

  const hasSpecies = (speciesId: string): boolean => {
    return collection.some((card) => card.speciesId === speciesId);
  };

  return (
    <CollectionContext.Provider
      value={{
        collection,
        stats,
        loading,
        refreshing,
        error,
        refreshCollection,
        addCard,
        hasSpecies,
      }}
    >
      {children}
    </CollectionContext.Provider>
  );
};

export const useCollection = (): CollectionContextValue => {
  const context = useContext(CollectionContext);
  if (!context) {
    throw new Error('useCollection must be used within CollectionProvider');
  }
  return context;
};
