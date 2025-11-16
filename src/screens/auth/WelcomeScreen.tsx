/**
 * Welcome Screen
 * First screen users see - introduces the app
 */

import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '@/types';
import { theme } from '@/theme';
import { Button } from '@/components/ui';

type WelcomeScreenProps = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Welcome'>;
};

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Logo/Title Section */}
        <View style={styles.header}>
          <Text style={styles.logo}>📸🦁</Text>
          <Text style={styles.title}>Snap Safari</Text>
          <Text style={styles.tagline}>Catch 'Em All in the Wild</Text>
        </View>

        {/* Features */}
        <View style={styles.features}>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>📷</Text>
            <Text style={styles.featureText}>Photograph wildlife in nature</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>🤖</Text>
            <Text style={styles.featureText}>AI identifies exact species</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>🎴</Text>
            <Text style={styles.featureText}>Collect beautiful cards</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>🏆</Text>
            <Text style={styles.featureText}>Discover rare encounters</Text>
          </View>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actions}>
        <Button
          title="Get Started"
          onPress={() => navigation.navigate('Signup')}
          variant="primary"
          fullWidth
        />
        <Button
          title="I Already Have an Account"
          onPress={() => navigation.navigate('Login')}
          variant="ghost"
          fullWidth
          style={styles.secondaryButton}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.screenPadding.horizontal,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: theme.spacing.xxxl,
  },
  logo: {
    fontSize: 80,
    marginBottom: theme.spacing.md,
  },
  title: {
    fontSize: theme.fontSizes.xxxl,
    fontWeight: theme.fontWeights.extrabold,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  tagline: {
    fontSize: theme.fontSizes.lg,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  features: {
    gap: theme.spacing.lg,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  featureIcon: {
    fontSize: 32,
  },
  featureText: {
    flex: 1,
    fontSize: theme.fontSizes.md,
    color: theme.colors.textSecondary,
  },
  actions: {
    padding: theme.screenPadding.horizontal,
    paddingBottom: theme.spacing.lg,
  },
  secondaryButton: {
    marginTop: theme.spacing.md,
  },
});

export default WelcomeScreen;
