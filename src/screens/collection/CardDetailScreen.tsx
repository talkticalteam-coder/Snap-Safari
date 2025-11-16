/**
 * Card Detail Screen
 * Full view of a species card with all information
 */

import React from 'react';
import { StyleSheet, SafeAreaView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { CollectionStackParamList } from '@/types';
import { theme } from '@/theme';
import { SpeciesCardLarge } from '@/components/cards';

type CardDetailScreenProps = {
  navigation: NativeStackNavigationProp<CollectionStackParamList, 'CardDetail'>;
  route: RouteProp<CollectionStackParamList, 'CardDetail'>;
};

const CardDetailScreen: React.FC<CardDetailScreenProps> = ({ route }) => {
  const { card } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <SpeciesCardLarge card={card} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
});

export default CardDetailScreen;
