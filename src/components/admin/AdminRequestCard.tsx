import { HsseRequest, RequestStatus } from '../../types/request';
import {
  formatDateTime,
  formatRequestTypeLabel,
  formatUrgencyLabel,
} from '../../utils/formatters';
import { RequestTypeIcon } from '../common/Icons';
import { StatusBadge } from '../common/StatusBadge';

interface AdminRequestCardProps {
  request: HsseRequest;
  updatingId: number | null;
  onUpdateStatus: (id: number, status: RequestStatus) => void;
}

export function AdminRequestCard({
  request,
  updatingId,
  onUpdateStatus,
}: AdminRequestCardProps) {
  const isUpdating = updatingId === request.id;

  return (
    <article className="card">
      <div className="request-card-btn" style={{ cursor: 'default' }}>
        <div className="request-type-badge-icon">
          <RequestTypeIcon type={request.requestType} size={22} />
        </div>
        <div className="request-card-main">
          <div className="request-card-top">
            <h4 className="request-item-title">{request.itemName}</h4>
            <StatusBadge status={request.status} />
          </div>
          <div className="request-meta-row">
            <span>#{request.id}</span>
            <span>•</span>
            <span>{formatRequestTypeLabel(request.requestType)}</span>
            <span>•</span>
            <span>{request.quantity}x</span>
          </div>
        </div>
      </div>

      <div className="request-expanded-details">
        <div className="detail-kv">
          <span className="detail-k">Pemohon</span>
          <span className="detail-v">{request.requesterName}</span>
        </div>
        <div className="detail-kv">
          <span className="detail-k">Departemen</span>
          <span className="detail-v">{request.department}</span>
        </div>
        {request.whatsAppNumber && (
          <div className="detail-kv">
            <span className="detail-k">WhatsApp</span>
            <span className="detail-v">{request.whatsAppNumber}</span>
          </div>
        )}
        <div className="detail-kv">
          <span className="detail-k">Urgensi</span>
          <span className="detail-v">{formatUrgencyLabel(request.urgency)}</span>
        </div>
        <div className="detail-kv">
          <span className="detail-k">Dibuat</span>
          <span className="detail-v">{formatDateTime(request.createdAt)}</span>
        </div>
        {request.notes && (
          <div className="detail-kv">
            <span className="detail-k">Catatan</span>
            <span className="detail-v">{request.notes}</span>
          </div>
        )}
      </div>

      {request.status === 'Pending' && (
        <div className="admin-actions-row">
          <button
            type="button"
            className="btn-approve"
            disabled={isUpdating}
            onClick={() => onUpdateStatus(request.id, 'Approved')}
          >
            {isUpdating ? <span className="spinner" aria-hidden="true" /> : 'Approve'}
          </button>
          <button
            type="button"
            className="btn-reject"
            disabled={isUpdating}
            onClick={() => onUpdateStatus(request.id, 'Rejected')}
          >
            {isUpdating ? <span className="spinner" aria-hidden="true" /> : 'Reject'}
          </button>
        </div>
      )}

      {request.status === 'Approved' && (
        <div className="admin-actions-row">
          <button
            type="button"
            className="btn-fulfill"
            disabled={isUpdating}
            onClick={() => onUpdateStatus(request.id, 'Fulfilled')}
          >
            {isUpdating ? (
              <span className="spinner" aria-hidden="true" />
            ) : (
              'Tandai Siap Dikirim / Fulfilled'
            )}
          </button>
        </div>
      )}
    </article>
  );
}
