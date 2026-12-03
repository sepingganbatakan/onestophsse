import { RequestType, UrgencyLevel } from '../types/request';

export function formatUrgencyLabel(urgency: UrgencyLevel): string {
  switch (urgency) {
    case 'Normal':
      return 'Normal';
    case 'Urgent':
      return 'Mendesak';
    case 'Critical':
      return 'Kritis';
    default:
      return urgency;
  }
}

export function formatRequestTypeLabel(type: RequestType): string {
  switch (type) {
    case 'PPE':
      return 'APD (PPE)';
    case 'Document':
      return 'Dokumen HSSE';
    case 'Other':
      return 'Lainnya';
    default:
      return type;
  }
}

export function formatDateTime(iso: string): string {
  try {
    const date = new Date(iso);
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return iso;
  }
}
