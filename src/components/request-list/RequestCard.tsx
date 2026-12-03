import { useState } from 'react';
import { HsseRequest } from '../../types/request';
import {
  formatDateTime,
  formatRequestTypeLabel,
  formatUrgencyLabel,
} from '../../utils/formatters';
import { RequestTypeIcon } from '../common/Icons';
import { StatusBadge } from '../common/StatusBadge';

interface RequestCardProps {
  request: HsseRequest;
}

export function RequestCard({ request }: RequestCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="card">
      <button
        type="button"
        className="request-card-btn"
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
      >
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
            <span>{request.quantity}x</span>
            <span>•</span>
            <span>{formatDateTime(request.createdAt)}</span>
          </div>
        </div>
      </button>

      {expanded && (
        <div className="request-expanded-details">
          <div className="detail-kv">
            <span className="detail-k">Kategori</span>
            <span className="detail-v">{formatRequestTypeLabel(request.requestType)}</span>
          </div>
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
          {request.notes && (
            <div className="detail-kv">
              <span className="detail-k">Catatan</span>
              <span className="detail-v">{request.notes}</span>
            </div>
          )}
          <div className="detail-kv">
            <span className="detail-k">Diperbarui</span>
            <span className="detail-v">{formatDateTime(request.updatedAt)}</span>
          </div>
        </div>
      )}
    </article>
  );
}
