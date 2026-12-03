interface ErrorSnackbarProps {
  message: string | null;
  onRetry?: () => void;
  onDismiss: () => void;
}

export function ErrorSnackbar({ message, onRetry, onDismiss }: ErrorSnackbarProps) {
  if (!message) return null;

  return (
    <div className="snackbar" role="alert">
      <span className="snackbar-msg">{message}</span>
      <div className="snackbar-actions">
        {onRetry && (
          <button type="button" className="snackbar-retry" onClick={onRetry}>
            Coba Lagi
          </button>
        )}
        <button
          type="button"
          className="snackbar-close"
          onClick={onDismiss}
          aria-label="Tutup pesan error"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
