import { useState } from 'react';
import { HsseRequest, RequestStatus } from '../../types/request';
import { RefreshIcon } from '../common/Icons';
import { AdminRequestCard } from './AdminRequestCard';

interface AdminViewProps {
  requests: HsseRequest[];
  isLoading: boolean;
  updatingId: number | null;
  onRefresh: () => void;
  onUpdateStatus: (id: number, status: RequestStatus) => void;
}

type AdminTab = 'Pending' | 'Approved' | 'All';

export function AdminView({
  requests,
  isLoading,
  updatingId,
  onRefresh,
  onUpdateStatus,
}: AdminViewProps) {
  const [tab, setTab] = useState<AdminTab>('Pending');

  const pendingCount = requests.filter((r) => r.status === 'Pending').length;
  const approvedCount = requests.filter((r) => r.status === 'Approved').length;

  const visibleRequests =
    tab === 'All' ? requests : requests.filter((r) => r.status === tab);

  return (
    <div className="form-stack">
      <div className="toolbar-row">
        <h2 className="card-title" style={{ fontSize: '1.1rem' }}>
          Panel Admin HSSE
        </h2>
        <button type="button" className="btn-refresh" onClick={onRefresh} disabled={isLoading}>
          <RefreshIcon size={15} />
          <span>{isLoading ? 'Memuat...' : 'Refresh'}</span>
        </button>
      </div>

      <div className="filter-scroll" role="tablist" aria-label="Filter Admin">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'Pending'}
          className={`filter-chip ${tab === 'Pending' ? 'active' : ''}`}
          onClick={() => setTab('Pending')}
        >
          Pending ({pendingCount})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'Approved'}
          className={`filter-chip ${tab === 'Approved' ? 'active' : ''}`}
          onClick={() => setTab('Approved')}
        >
          Siapkan Kirim ({approvedCount})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'All'}
          className={`filter-chip ${tab === 'All' ? 'active' : ''}`}
          onClick={() => setTab('All')}
        >
          Semua ({requests.length})
        </button>
      </div>

      {isLoading && requests.length === 0 ? (
        <div className="form-stack">
          {[1, 2].map((n) => (
            <div key={n} className="card form-stack">
              <div className="skeleton-line" style={{ width: '70%' }} />
              <div className="skeleton-line" style={{ width: '45%' }} />
            </div>
          ))}
        </div>
      ) : visibleRequests.length === 0 ? (
        <section className="card" style={{ textAlign: 'center' }}>
          <p className="greeting-subtitle">
            {tab === 'Pending'
              ? 'Tidak ada permintaan menunggu persetujuan.'
              : tab === 'Approved'
                ? 'Tidak ada permintaan disetujui yang menunggu pengiriman.'
                : 'Belum ada data permintaan.'}
          </p>
        </section>
      ) : (
        visibleRequests.map((request) => (
          <AdminRequestCard
            key={request.id}
            request={request}
            updatingId={updatingId}
            onUpdateStatus={onUpdateStatus}
          />
        ))
      )}
    </div>
  );
}
