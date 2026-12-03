import { useCallback, useEffect, useState } from 'react';
import { loadOfflineQueue } from '../services/storage';
import { flushOfflineQueue } from '../services/sync';

export function useOnlineStatus(onSynced?: (count: number) => void) {
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [queuedCount, setQueuedCount] = useState<number>(() => loadOfflineQueue().length);
  const [isSyncing, setIsSyncing] = useState(false);

  const refreshQueueCount = useCallback(() => {
    setQueuedCount(loadOfflineQueue().length);
  }, []);

  const syncNow = useCallback(async () => {
    if (!navigator.onLine) return;
    if (loadOfflineQueue().length === 0) {
      setQueuedCount(0);
      return;
    }

    setIsSyncing(true);
    try {
      const result = await flushOfflineQueue();
      setQueuedCount(result.remainingCount);
      if (result.sentCount > 0 && onSynced) {
        onSynced(result.sentCount);
      }
    } finally {
      setIsSyncing(false);
    }
  }, [onSynced]);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      void syncNow();
    };

    const handleOffline = () => {
      setIsOnline(false);
      refreshQueueCount();
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    if (navigator.onLine && loadOfflineQueue().length > 0) {
      void syncNow();
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [refreshQueueCount, syncNow]);

  return {
    isOnline,
    queuedCount,
    isSyncing,
    refreshQueueCount,
    syncNow,
  };
}
