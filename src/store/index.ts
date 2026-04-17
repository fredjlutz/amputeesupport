/**
 * App State — Zustand store
 *
 * Lightweight global state for the NAVU app.
 * All persistent data is written through to storage.ts (encrypted MMKV).
 * This store holds in-memory state for the current session.
 */

import {create} from 'zustand';
import {DEFAULT_PHASE, Phase} from '../constants/phases';
import {getUserSettings, saveUserSettings} from '../services/storage';
import type {SupportedLanguageCode} from '../i18n';
import i18n from '../i18n';

interface AppState {
  // User settings
  phase: Phase;
  language: SupportedLanguageCode;
  onboardingComplete: boolean;
  consentGiven: boolean;
  exerciseReminderHour: number;
  exerciseReminderMinute: number;
  skinCheckReminderHour: number;
  skinCheckReminderMinute: number;

  // Daily monitoring state (current session)
  todaySocketComfort: number | null;
  todaySkinCheckDone: boolean;
  todayMood: number | null;

  // Actions
  setPhase: (phase: Phase) => void;
  setLanguage: (language: SupportedLanguageCode) => void;
  completeOnboarding: () => void;
  giveConsent: () => void;
  setExerciseReminder: (hour: number, minute: number) => void;
  setSkinCheckReminder: (hour: number, minute: number) => void;
  setTodaySocketComfort: (score: number) => void;
  setTodaySkinCheckDone: (done: boolean) => void;
  setTodayMood: (mood: number) => void;
  loadSettings: () => void;
}

export const useAppStore = create<AppState>((set, _get) => ({
  phase: DEFAULT_PHASE,
  language: 'en',
  onboardingComplete: false,
  consentGiven: false,
  exerciseReminderHour: 7,
  exerciseReminderMinute: 0,
  skinCheckReminderHour: 8,
  skinCheckReminderMinute: 0,
  todaySocketComfort: null,
  todaySkinCheckDone: false,
  todayMood: null,

  setPhase: (phase: Phase) => {
    set({phase});
    saveUserSettings({phase});
  },

  setLanguage: (language: SupportedLanguageCode) => {
    set({language});
    i18n.changeLanguage(language);
    saveUserSettings({language});
  },

  completeOnboarding: () => {
    set({onboardingComplete: true});
    saveUserSettings({onboardingComplete: true});
  },

  giveConsent: () => {
    set({consentGiven: true});
    saveUserSettings({consentGiven: true, consentDate: new Date().toISOString()});
  },

  setExerciseReminder: (hour: number, minute: number) => {
    set({exerciseReminderHour: hour, exerciseReminderMinute: minute});
    saveUserSettings({exerciseReminderHour: hour, exerciseReminderMinute: minute});
  },

  setSkinCheckReminder: (hour: number, minute: number) => {
    set({skinCheckReminderHour: hour, skinCheckReminderMinute: minute});
    saveUserSettings({skinCheckReminderHour: hour, skinCheckReminderMinute: minute});
  },

  setTodaySocketComfort: (score: number) => set({todaySocketComfort: score}),
  setTodaySkinCheckDone: (done: boolean) => set({todaySkinCheckDone: done}),
  setTodayMood: (mood: number) => set({todayMood: mood}),

  loadSettings: () => {
    const settings = getUserSettings();
    set({
      phase: settings.phase as Phase,
      language: settings.language as SupportedLanguageCode,
      onboardingComplete: settings.onboardingComplete,
      consentGiven: settings.consentGiven,
      exerciseReminderHour: settings.exerciseReminderHour,
      exerciseReminderMinute: settings.exerciseReminderMinute,
      skinCheckReminderHour: settings.skinCheckReminderHour,
      skinCheckReminderMinute: settings.skinCheckReminderMinute,
    });
    i18n.changeLanguage(settings.language);
  },
}));
