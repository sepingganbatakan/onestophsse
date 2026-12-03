interface StatusBannerProps {
  isOnline: boolean;
  isSyncing: boolean;
  queuedCount: number;
  syncedNotice: string | null;
}

export function StatusBanner({ isOnline, isSyncing, queuedCount, syncedNotice }: StatusBannerProps) {
  if (!isOnline) {
    return (
      <div className="status-banner offline" role="status" aria-live="polite">
        <span>
          Offline — permintaan akan otomatis dikirim saat sinyal kembali
          {queuedCount > 0 ? ` (${queuedCount} dalam antrean)` : ''}
        </span>
      </div>
    );
  }

  if (isSyncing) {
    return (
      <div className="status-banner syncing" role="status" aria-live="polite">
        <span className="spinner spinner-dark" aria-hidden="true" />
        <span>Mengirim {queuedCount} permintaan yang tertunda...</span>
      </div>
    );
  }

  if (syncedNotice) {
    return (
      <div className="status-banner synced" role="status" aria-live="polite">
        <span>{syncedNotice}</span>
      </div>
    );
  }

  return null;
}
