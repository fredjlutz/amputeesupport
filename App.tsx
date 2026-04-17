import React, {useEffect, useState} from 'react';
import {StyleSheet, View, Text, ActivityIndicator} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import './src/i18n';
import {initStorage, getUserSettings} from './src/services/storage';
import {scheduleWeeklyMoodCheck} from './src/services/notifications';
import {useAppStore} from './src/store';
import AppNavigator from './src/navigation/AppNavigator';
import OnboardingScreen from './src/screens/Onboarding';
import CrisisButton from './src/components/CrisisButton';
import {COLORS} from './src/constants/colors';

/**
 * Root component.
 *
 * Startup sequence:
 *   1. initStorage() — async, generates/retrieves AES-256 key from OS keychain
 *   2. loadSettings() — reads persisted user settings into Zustand store
 *   3. If onboarding incomplete → show OnboardingScreen
 *   4. If onboarding complete → show main NavigationContainer + AppNavigator
 *
 * CrisisButton is rendered outside NavigationContainer so it appears
 * during onboarding and on every screen. Numbers are hardcoded in
 * src/constants/crisis.ts — never fetched from a network source.
 */

export default function App(): React.JSX.Element {
  const [storageReady, setStorageReady] = useState(false);
  const {onboardingComplete, loadSettings} = useAppStore();

  useEffect(() => {
    initStorage()
      .then(() => {
        loadSettings();
        const settings = getUserSettings();
        if (settings.onboardingComplete) {
          scheduleWeeklyMoodCheck();
        }
        setStorageReady(true);
      })
      .catch(err => {
        console.error('[NAVU] Storage init error:', err);
        setStorageReady(true);
      });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Loading (storage initialising) ────────────────────────────────────────

  if (!storageReady) {
    return (
      <GestureHandlerRootView style={styles.root}>
        <SafeAreaProvider>
          <View style={styles.splash}>
            <Text style={styles.splashName}>NAVU</Text>
            <ActivityIndicator
              color={COLORS.primary}
              size="small"
              style={styles.splashSpinner}
            />
          </View>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    );
  }

  // ── Onboarding (first launch / consent not given) ─────────────────────────

  if (!onboardingComplete) {
    return (
      <GestureHandlerRootView style={styles.root}>
        <SafeAreaProvider>
          {/*
           * CrisisButton is present during onboarding.
           * SADAG 0800 567 567 is always reachable — no network needed.
           */}
          <CrisisButton />
          <OnboardingScreen />
        </SafeAreaProvider>
      </GestureHandlerRootView>
    );
  }

  // ── Main app ──────────────────────────────────────────────────────────────

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <NavigationContainer>
          {/*
           * CrisisButton renders as a floating overlay on every screen.
           * SADAG 0800 567 567 / Lifeline 0861 322 322 / SMS 31393
           * Numbers are hardcoded in src/constants/crisis.ts — never fetched from network.
           */}
          <CrisisButton />
          <AppNavigator />
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1},
  splash: {
    flex: 1,
    backgroundColor: COLORS.bg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  splashName: {
    fontSize: 48,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 2,
    marginBottom: 24,
  },
  splashSpinner: {marginTop: 8},
});
