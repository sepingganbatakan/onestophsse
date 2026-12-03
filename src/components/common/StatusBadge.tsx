import { RequestStatus } from '../../types/request';

interface StatusBadgeProps {
  status: RequestStatus | 'Queued';
}

const STATUS_META: Record<RequestStatus | 'Queued', { label: string; className: string }> = {
  Pending: { label: 'Pending', className: 'status-pending' },
  Approved: { label: 'Approved', className: 'status-approved' },
  Rejected: { label: 'Rejected', className: 'status-rejected' },
  Fulfilled: { label: 'Siap / Fulfilled', className: 'status-fulfilled' },
  Queued: { label: 'Menunggu Sinyal', className: 'status-queued' },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const meta = STATUS_META[status] ?? STATUS_META.Pending;
  return <span className={`status-pill ${meta.className}`}>{meta.label}</span>;
}
