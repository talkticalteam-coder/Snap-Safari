/**
 * Achievements Screen
 * Display user achievements (placeholder for post-MVP)
 */

import React from 'react';
import { StyleSheet, SafeAreaView } from 'react-native';
import { theme } from '@/theme';
import { EmptyState } from '@/components/ui';

const AchievementsScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <EmptyState
        icon={<Text style={styles.icon}>🏆</Text>}
        title="Achievements Coming Soon"
        message="Complete challenges and unlock special badges for your collection milestones!"
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  icon: {
    fontSize: 80,
  },
});

export default AchievementsScreen;
