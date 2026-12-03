import { HsseRequest } from '../../types/request';
import { CheckIcon } from '../common/Icons';

interface SuccessCardProps {
  submittedRequest: HsseRequest | null;
  queuedOffline: boolean;
  onNewRequest: () => void;
  onViewStatus: () => void;
}

export function SuccessCard({
  submittedRequest,
  queuedOffline,
  onNewRequest,
  onViewStatus,
}: SuccessCardProps) {
  return (
    <section className="card success-card" aria-live="polite">
      <div className="success-icon-circle">
        <CheckIcon size={28} />
      </div>
      <h3 className="greeting-title" style={{ fontSize: '1.15rem' }}>
        {queuedOffline ? 'Permintaan Disimpan (Offline)' : 'Permintaan Berhasil Dikirim!'}
      </h3>
      <p className="greeting-subtitle" style={{ marginBottom: 16 }}>
        {queuedOffline
          ? 'Sinyal sedang terputus. Permintaan Anda disimpan di perangkat dan akan otomatis terkirim saat online.'
          : `Permintaan #${submittedRequest?.id ?? ''} (${submittedRequest?.itemName ?? ''}) sedang diproses. Notifikasi WhatsApp telah dijadwalkan.`}
      </p>

      <div className="form-stack">
        <button type="button" className="btn-primary" onClick={onNewRequest}>
          Buat Permintaan Baru
        </button>
        <button type="button" className="btn-secondary" onClick={onViewStatus}>
          Lihat Status Permintaan
        </button>
      </div>
    </section>
  );
}
