import { useState } from 'react';
import { HsseRequest, QueuedRequestItem, RequestStatus } from '../../types/request';
import { formatDateTime } from '../../utils/formatters';
import { RefreshIcon, RequestTypeIcon } from '../common/Icons';
import { StatusBadge } from '../common/StatusBadge';
import { RequestCard } from './RequestCard';

interface RequestListViewProps {
  requests: HsseRequest[];
  queuedItems: QueuedRequestItem[];
  isLoading: boolean;
  onRefresh: () => void;
}

const FILTER_OPTIONS: { value: 'ALL' | RequestStatus; label: string }[] = [
  { value: 'ALL', label: 'Semua' },
  { value: 'Pending', label: 'Pending' },
  { value: 'Approved', label: 'Approved' },
  { value: 'Fulfilled', label: 'Siap / Fulfilled' },
  { value: 'Rejected', label: 'Rejected' },
];

export function RequestListView({
  requests,
  queuedItems,
  isLoading,
  onRefresh,
}: RequestListViewProps) {
  const [filter, setFilter] = useState<'ALL' | RequestStatus>('ALL');

  const filteredRequests =
    filter === 'ALL' ? requests : requests.filter((item) => item.status === filter);

  return (
    <div className="form-stack">
      <div className="toolbar-row">
        <h2 className="card-title" style={{ fontSize: '1.1rem' }}>
          Daftar Permintaan
        </h2>
        <button type="button" className="btn-refresh" onClick={onRefresh} disabled={isLoading}>
          <RefreshIcon size={15} />
          <span>{isLoading ? 'Memuat...' : 'Refresh'}</span>
        </button>
      </div>

      <div className="filter-scroll" role="tablist" aria-label="Filter status">
        {FILTER_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={filter === option.value}
            className={`filter-chip ${filter === option.value ? 'active' : ''}`}
            onClick={() => setFilter(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>

      {filter === 'ALL' &&
        queuedItems.map((q) => (
          <article key={q.localId} className="card" style={{ borderLeft: '4px solid #F59E0B' }}>
            <div className="request-card-btn">
              <div className="request-type-badge-icon">
                <RequestTypeIcon type={q.payload.requestType} size={22} />
              </div>
              <div className="request-card-main">
                <div className="request-card-top">
                  <h4 className="request-item-title">{q.payload.itemName}</h4>
                  <StatusBadge status="Queued" />
                </div>
                <div className="request-meta-row">
                  <span>{q.payload.quantity}x</span>
                  <span>•</span>
                  <span>Antrean Offline ({formatDateTime(q.queuedAt)})</span>
                </div>
              </div>
            </div>
          </article>
        ))}

      {isLoading && requests.length === 0 ? (
        <div className="form-stack" aria-label="Memuat permintaan">
          {[1, 2, 3].map((n) => (
            <div key={n} className="card form-stack">
              <div className="skeleton-line" style={{ width: '65%' }} />
              <div className="skeleton-line" style={{ width: '40%' }} />
            </div>
          ))}
        </div>
      ) : filteredRequests.length === 0 && (filter !== 'ALL' || queuedItems.length === 0) ? (
        <section className="card" style={{ textAlign: 'center' }}>
          <p className="greeting-subtitle">
            Belum ada permintaan pada kategori status ini.
          </p>
        </section>
      ) : (
        filteredRequests.map((req) => <RequestCard key={req.id} request={req} />)
      )}
    </div>
  );
}
