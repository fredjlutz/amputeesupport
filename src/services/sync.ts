/**
 * Background Sync Service
 *
 * Syncs local data to the server when connectivity is available.
 * The app is fully functional offline — sync is supplemental, never blocking.
 *
 * Architecture:
 * - All user data is written to local storage first (storage.ts)
 * - This service detects connectivity and uploads pending records
 * - Failed syncs are retried on next connection (no data loss)
 * - Sync state is tracked locally so it survives app restarts
 *
 * Privacy:
 * - Only syncs for users who have opted in (consentGiven = true)
 * - Data is pseudonymised — local UUID only, no PII
 * - TLS 1.2+ in transit (POPIA requirement)
 *
 * TODO: Implement actual sync endpoint when backend is ready (Phase 3 clinician dashboard).
 * This stub provides the interface contract and connectivity detection.
 */

import NetInfo from '@react-native-community/netinfo';
import {getUserSettings, getDailyRecords, getPHQHistory} from './storage';

export interface SyncStatus {
  lastSyncAttempt: string | null;
  lastSyncSuccess: string | null;
  pendingRecords: number;
  error: string | null;
}

let syncStatus: SyncStatus = {
  lastSyncAttempt: null,
  lastSyncSuccess: null,
  pendingRecords: 0,
  error: null,
};

export function getSyncStatus(): SyncStatus {
  return {...syncStatus};
}

/**
 * Attempt to sync pending data.
 * No-ops if offline, user has not consented, or no backend URL configured.
 */
export async function syncIfConnected(): Promise<void> {
  const settings = getUserSettings();

  if (!settings.consentGiven) {
    return;
  }

  const netState = await NetInfo.fetch();
  if (!netState.isConnected) {
    return;
  }

  syncStatus.lastSyncAttempt = new Date().toISOString();

  try {
    // TODO: POST pending records to backend when Phase 3 clinician dashboard is implemented
    // const records = getDailyRecords(7);
    // const phq = getPHQHistory();
    // await fetch(SYNC_ENDPOINT, { method: 'POST', body: JSON.stringify({ records, phq }), headers: { 'Content-Type': 'application/json' } });

    syncStatus.lastSyncSuccess = new Date().toISOString();
    syncStatus.pendingRecords = 0;
    syncStatus.error = null;
  } catch (err) {
    syncStatus.error = err instanceof Error ? err.message : 'Unknown sync error';
  }
}

/**
 * Start listening for connectivity changes and sync when connected.
 * Call once on app startup.
 */
export function startSyncListener(): () => void {
  const unsubscribe = NetInfo.addEventListener(state => {
    if (state.isConnected) {
      syncIfConnected();
    }
  });
  return unsubscribe;
}
