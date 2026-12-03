import { createHsseRequest } from './api';
import { loadOfflineQueue, saveOfflineQueue } from './storage';

export interface SyncResult {
  sentCount: number;
  remainingCount: number;
}

let isSyncing = false;

export async function flushOfflineQueue(): Promise<SyncResult> {
  if (isSyncing || !navigator.onLine) {
    return { sentCount: 0, remainingCount: loadOfflineQueue().length };
  }

  const queue = loadOfflineQueue();
  if (queue.length === 0) {
    return { sentCount: 0, remainingCount: 0 };
  }

  isSyncing = true;
  let sentCount = 0;
  const remaining = [...queue];

  try {
    while (remaining.length > 0) {
      const current = remaining[0];
      try {
        await createHsseRequest(current.payload);
        remaining.shift();
        sentCount += 1;
        saveOfflineQueue(remaining);
      } catch {
        // Stop on first failure and preserve remaining items for next online retry.
        break;
      }
    }
  } finally {
    isSyncing = false;
  }

  return { sentCount, remainingCount: remaining.length };
}
