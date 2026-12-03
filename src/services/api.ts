import {
  CreateRequestPayload,
  HsseRequest,
  RequestStatus,
  RequestType,
} from '../types/request';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000').replace(/\/+$/, '');
const REQUEST_TIMEOUT_MS = 12000;

export class ApiError extends Error {
  status?: number;
  isNetworkError: boolean;

  constructor(message: string, options?: { status?: number; isNetworkError?: boolean }) {
    super(message);
    this.name = 'ApiError';
    this.status = options?.status;
    this.isNetworkError = Boolean(options?.isNetworkError);
  }
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...(init?.headers ?? {}),
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      let message = `Server error (${response.status})`;
      try {
        const body = await response.json();
        if (body?.message) message = body.message;
        else if (body?.title) message = body.title;
      } catch {
        // Fallback to status message.
      }
      throw new ApiError(message, { status: response.status });
    }

    return (await response.json()) as T;
  } catch (err) {
    if (err instanceof ApiError) {
      throw err;
    }
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new ApiError('Koneksi timeout. Periksa jaringan Anda.', { isNetworkError: true });
    }
    throw new ApiError('Tidak dapat terhubung ke server HSSE.', { isNetworkError: true });
  } finally {
    window.clearTimeout(timer);
  }
}

export function createHsseRequest(payload: CreateRequestPayload): Promise<HsseRequest> {
  return requestJson<HsseRequest>('/api/requests', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function fetchHsseRequests(filters?: {
  status?: RequestStatus;
  type?: RequestType;
}): Promise<HsseRequest[]> {
  const params = new URLSearchParams();
  if (filters?.status) params.set('status', filters.status);
  if (filters?.type) params.set('type', filters.type);
  const qs = params.toString();
  return requestJson<HsseRequest[]>(`/api/requests${qs ? `?${qs}` : ''}`);
}

export function updateHsseRequestStatus(id: number, status: RequestStatus): Promise<HsseRequest> {
  return requestJson<HsseRequest>(`/api/requests/${id}/status`, {
    method: 'PUT',
    body: JSON.stringify({ status }),
  });
}
