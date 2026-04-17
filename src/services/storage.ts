/**
 * Encrypted Local Storage Service
 *
 * Wraps react-native-mmkv with AES-256 encryption.
 * All health data is classified as "special personal information" under POPIA Section 26.
 *
 * POPIA requirements met:
 * - AES-256 encryption at rest (MMKV + per-device key)
 * - Encryption key generated on first launch, stored in OS keychain — never hardcoded
 * - User-controlled data deletion (see clearAllUserData)
 * - Pseudonymisation: user ID is a locally generated UUID, not tied to identity
 * - Data export on demand (see exportUserData)
 *
 * All data is stored locally first. Sync happens separately (see sync.ts).
 * The app functions fully offline — storage never makes network calls.
 *
 * Initialisation:
 *   Call and await initStorage() once in App.tsx before rendering any screen.
 *   All exported functions will throw if called before initStorage() resolves.
 */

import 'react-native-get-random-values';
import {MMKV} from 'react-native-mmkv';
import * as Keychain from 'react-native-keychain';

// ─── Encryption key management ────────────────────────────────────────────────

const KEYCHAIN_SERVICE = 'navu.mmkv.encryptionKey';

async function getOrCreateEncryptionKey(): Promise<string> {
  // Try to retrieve an existing key from the OS keychain
  try {
    const existing = await Keychain.getGenericPassword({service: KEYCHAIN_SERVICE});
    if (existing && existing.password) {
      return existing.password;
    }
  } catch {
    // Keychain read failed — generate a new key
  }

  // Generate a new 32-byte cryptographically random key
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  const key = Array.from(bytes)
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');

  try {
    await Keychain.setGenericPassword('navu', key, {
      service: KEYCHAIN_SERVICE,
      accessible: Keychain.ACCESSIBLE.AFTER_FIRST_UNLOCK,
    });
  } catch {
    // Keychain save failed (e.g. no secure hardware) — key is still usable this session
    // Data will not survive a reinstall. Log for debugging — do not surface to user.
    console.warn(
      '[NAVU] Could not persist encryption key to OS keychain. ' +
      'Data encryption is active this session but may not survive reinstall.',
    );
  }

  return key;
}

// ─── Storage instance ─────────────────────────────────────────────────────────

let _storage: MMKV | null = null;

function getStorage(): MMKV {
  if (!_storage) {
    throw new Error(
      '[NAVU] Storage accessed before initStorage() resolved. ' +
      'Await initStorage() in App.tsx before rendering.',
    );
  }
  return _storage;
}

/**
 * Initialize encrypted storage. Must be awaited before any storage calls.
 * Call once in App.tsx on startup.
 */
export async function initStorage(): Promise<void> {
  const key = await getOrCreateEncryptionKey();
  _storage = new MMKV({
    id: 'navu-storage',
    encryptionKey: key,
  });
}

// ─── Daily monitoring ─────────────────────────────────────────────────────────

export interface DailyRecord {
  date: string; // ISO date string YYYY-MM-DD
  socketComfort?: number; // 0–10
  skinCheckComplete?: boolean;
  skinPhotoUri?: string;
  phantomPain?: number; // 0–10
  residualPain?: number; // 0–10
  painNote?: string;
  mood?: number; // 1–5
}

export function saveDailyRecord(record: DailyRecord): void {
  const key = `daily:${record.date}`;
  getStorage().set(key, JSON.stringify(record));
}

export function getDailyRecord(date: string): DailyRecord | null {
  const key = `daily:${date}`;
  const raw = getStorage().getString(key);
  if (!raw) return null;
  return JSON.parse(raw) as DailyRecord;
}

export function getDailyRecords(days: number = 30): DailyRecord[] {
  const records: DailyRecord[] = [];
  const allKeys = getStorage().getAllKeys();
  const dailyKeys = allKeys
    .filter(k => k.startsWith('daily:'))
    .sort()
    .slice(-days);
  for (const key of dailyKeys) {
    const raw = getStorage().getString(key);
    if (raw) records.push(JSON.parse(raw) as DailyRecord);
  }
  return records;
}

// ─── User settings ────────────────────────────────────────────────────────────

export interface UserSettings {
  phase: string;
  language: string;
  exerciseReminderHour: number;
  exerciseReminderMinute: number;
  skinCheckReminderHour: number;
  skinCheckReminderMinute: number;
  onboardingComplete: boolean;
  consentGiven: boolean;
  consentDate?: string;
}

const DEFAULT_SETTINGS: UserSettings = {
  phase: 'pre_prosthetic',
  language: 'en',
  exerciseReminderHour: 7,
  exerciseReminderMinute: 0,
  skinCheckReminderHour: 8,
  skinCheckReminderMinute: 0,
  onboardingComplete: false,
  consentGiven: false,
};

export function saveUserSettings(settings: Partial<UserSettings>): void {
  const existing = getUserSettings();
  getStorage().set('settings', JSON.stringify({...existing, ...settings}));
}

export function getUserSettings(): UserSettings {
  const raw = getStorage().getString('settings');
  if (!raw) return {...DEFAULT_SETTINGS};
  return {...DEFAULT_SETTINGS, ...JSON.parse(raw)} as UserSettings;
}

// ─── PHQ screening history ────────────────────────────────────────────────────

export interface PHQResult {
  date: string;
  phq2Score: number;
  phq9Score?: number;
  escalated: boolean;
}

export function savePHQResult(result: PHQResult): void {
  const history = getPHQHistory();
  history.push(result);
  getStorage().set('phq_history', JSON.stringify(history));
}

export function getPHQHistory(): PHQResult[] {
  const raw = getStorage().getString('phq_history');
  if (!raw) return [];
  return JSON.parse(raw) as PHQResult[];
}

// ─── Data management (POPIA compliance) ──────────────────────────────────────

/**
 * Permanently deletes all user health data.
 * Called from Settings when the user exercises their POPIA right to deletion.
 * Preserves language and phase settings but wipes all personal health data.
 */
export function clearAllUserData(): void {
  const store = getStorage();
  const allKeys = store.getAllKeys();
  const dataKeys = allKeys.filter(
    k => k.startsWith('daily:') || k === 'phq_history',
  );
  for (const key of dataKeys) {
    store.delete(key);
  }
}

/**
 * Exports all user data as a JSON string for user download.
 * POPIA requires users to be able to access and export their personal data.
 */
export function exportUserData(): string {
  const settings = getUserSettings();
  const dailyRecords = getDailyRecords(365);
  const phqHistory = getPHQHistory();
  return JSON.stringify({settings, dailyRecords, phqHistory}, null, 2);
}
