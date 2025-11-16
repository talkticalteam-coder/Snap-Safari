/**
 * Collection Screen
 * Grid view of all collected species cards
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  RefreshControl,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CollectionStackParamList } from '@/types';
import { theme } from '@/theme';
import { useCollection } from '@/context/CollectionContext';
import { SpeciesCard } from '@/components/cards';
import { EmptyState, LoadingSpinner } from '@/components/ui';

type CollectionScreenProps = {
  navigation: NativeStackNavigationProp<CollectionStackParamList, 'Collection'>;
};

const CollectionScreen: React.FC<CollectionScreenProps> = ({ navigation }) => {
  const { collection, stats, loading, refreshing, refreshCollection } = useCollection();

  if (loading && !refreshing) {
    return <LoadingSpinner message="Loading your collection..." />;
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My Collection</Text>
        {stats && (
          <View style={styles.stats}>
            <Text style={styles.statText}>
              {stats.totalSpecies} Species • {stats.totalCards} Cards
            </Text>
            <Text style={styles.completionText}>
              {stats.completionPercentage.toFixed(1)}% Complete
            </Text>
          </View>
        )}
      </View>

      {/* Collection Grid */}
      {collection.length === 0 ? (
        <EmptyState
          title="No Species Yet"
          message="Start photographing wildlife to build your collection! Each discovery becomes a beautiful collectible card."
          actionLabel="Take First Photo"
          onAction={() => {
            // Navigate to camera tab
            navigation.getParent()?.navigate('CameraTab');
          }}
        />
      ) : (
        <FlatList
          data={collection}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={refreshCollection}
              tintColor={theme.colors.primary}
            />
          }
          renderItem={({ item }) => (
            <SpeciesCard
              card={item}
              onPress={() =>
                navigation.navigate('CardDetail', {
                  cardId: item.id,
                  card: item,
                })
              }
            />
          )}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    padding: theme.spacing.md,
    backgroundColor: theme.colors.backgroundCard,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  title: {
    fontSize: theme.fontSizes.xxl,
    fontWeight: theme.fontWeights.extrabold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statText: {
    fontSize: theme.fontSizes.sm,
    color: theme.colors.textSecondary,
  },
  completionText: {
    fontSize: theme.fontSizes.sm,
    color: theme.colors.primary,
    fontWeight: theme.fontWeights.semibold,
  },
  grid: {
    padding: theme.spacing.md,
  },
  row: {
    justifyContent: 'space-between',
  },
});

export default CollectionScreen;
