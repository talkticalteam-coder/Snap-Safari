/**
 * Profile Screen
 * User profile with stats and settings
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ProfileStackParamList, RarityTier, AnimalCategory } from '@/types';
import { theme } from '@/theme';
import { useAuth } from '@/context/AuthContext';
import { useCollection } from '@/context/CollectionContext';
import { Button, Badge } from '@/components/ui';

type ProfileScreenProps = {
  navigation: NativeStackNavigationProp<ProfileStackParamList, 'Profile'>;
};

const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }) => {
  const { user, signOut } = useAuth();
  const { stats } = useCollection();

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.displayName?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase()}
            </Text>
          </View>
          <Text style={styles.name}>{user?.displayName || 'Safari Explorer'}</Text>
          <Text style={styles.email}>{user?.email}</Text>
        </View>

        {/* Stats */}
        {stats && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Collection Stats</Text>

            <View style={styles.statsGrid}>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>{stats.totalSpecies}</Text>
                <Text style={styles.statLabel}>Species</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>{stats.totalCards}</Text>
                <Text style={styles.statLabel}>Total Cards</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>{stats.completionPercentage.toFixed(0)}%</Text>
                <Text style={styles.statLabel}>Complete</Text>
              </View>
            </View>

            {/* Rarity Breakdown */}
            <View style={styles.breakdownSection}>
              <Text style={styles.breakdownTitle}>By Rarity</Text>
              <View style={styles.badges}>
                {Object.entries(stats.rarityBreakdown).map(([rarity, count]) => (
                  <View key={rarity} style={styles.badgeItem}>
                    <Badge label={rarity} variant="rarity" rarity={rarity as RarityTier} />
                    <Text style={styles.badgeCount}>{count}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Category Breakdown */}
            <View style={styles.breakdownSection}>
              <Text style={styles.breakdownTitle}>By Category</Text>
              <View style={styles.badges}>
                {Object.entries(stats.categoryBreakdown).map(([category, count]) => (
                  <View key={category} style={styles.badgeItem}>
                    <Badge
                      label={category}
                      style={{
                        backgroundColor:
                          theme.colors.category[category as AnimalCategory],
                      }}
                    />
                    <Text style={styles.badgeCount}>{count}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}

        {/* Menu */}
        <View style={styles.section}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('Achievements')}
          >
            <Text style={styles.menuText}>🏆 Achievements</Text>
            <Text style={styles.menuChevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('Settings')}
          >
            <Text style={styles.menuText}>⚙️ Settings</Text>
            <Text style={styles.menuChevron}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Sign Out */}
        <Button
          title="Sign Out"
          onPress={handleSignOut}
          variant="outline"
          style={styles.signOutButton}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.md,
  },
  header: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xl,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  avatarText: {
    fontSize: theme.fontSizes.xxl,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.white,
  },
  name: {
    fontSize: theme.fontSizes.xl,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  email: {
    fontSize: theme.fontSizes.sm,
    color: theme.colors.textSecondary,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    fontSize: theme.fontSizes.lg,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  statBox: {
    flex: 1,
    backgroundColor: theme.colors.backgroundCard,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  statValue: {
    fontSize: theme.fontSizes.xxl,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
  },
  statLabel: {
    fontSize: theme.fontSizes.xs,
    color: theme.colors.textSecondary,
    textTransform: 'uppercase',
  },
  breakdownSection: {
    marginTop: theme.spacing.lg,
  },
  breakdownTitle: {
    fontSize: theme.fontSizes.sm,
    fontWeight: theme.fontWeights.semibold,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
    textTransform: 'uppercase',
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  badgeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  badgeCount: {
    fontSize: theme.fontSizes.sm,
    fontWeight: theme.fontWeights.semibold,
    color: theme.colors.text,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: theme.colors.backgroundCard,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  menuText: {
    fontSize: theme.fontSizes.md,
    color: theme.colors.text,
  },
  menuChevron: {
    fontSize: theme.fontSizes.xl,
    color: theme.colors.textMuted,
  },
  signOutButton: {
    marginTop: theme.spacing.lg,
  },
});

export default ProfileScreen;
