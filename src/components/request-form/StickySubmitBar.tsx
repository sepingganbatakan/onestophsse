interface StickySubmitBarProps {
  visible: boolean;
  isSubmitting: boolean;
  isOnline: boolean;
  onSubmit: () => void;
}

export function StickySubmitBar({
  visible,
  isSubmitting,
  isOnline,
  onSubmit,
}: StickySubmitBarProps) {
  if (!visible) return null;

  return (
    <div className="sticky-submit-bar">
      <div className="sticky-submit-inner">
        <button
          type="button"
          className="btn-primary"
          disabled={isSubmitting}
          onClick={onSubmit}
        >
          {isSubmitting ? (
            <>
              <span className="spinner" aria-hidden="true" />
              <span>Mengirim Permintaan...</span>
            </>
          ) : isOnline ? (
            <span>Kirim Permintaan</span>
          ) : (
            <span>Simpan ke Antrean Offline</span>
          )}
        </button>
      </div>
    </div>
  );
}
