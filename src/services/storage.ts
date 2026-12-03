import { CreateRequestPayload, QueuedRequestItem, UserProfile } from '../types/request';

const PROFILE_KEY = 'onestophsse_user_profile_v1';
const QUEUE_KEY = 'onestophsse_offline_queue_v1';

export function loadUserProfile(): UserProfile | null {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<UserProfile>;
    if (!parsed.name && !parsed.department && !parsed.whatsAppNumber) {
      return null;
    }
    return {
      name: parsed.name ?? '',
      department: parsed.department ?? '',
      whatsAppNumber: parsed.whatsAppNumber ?? '',
    };
  } catch {
    return null;
  }
}

export function saveUserProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors in restricted browsers.
  }
}

export function loadOfflineQueue(): QueuedRequestItem[] {
  try {
    const raw = localStorage.getItem(QUEUE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveOfflineQueue(items: QueuedRequestItem[]): void {
  try {
    localStorage.setItem(QUEUE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors.
  }
}

export function enqueueOfflineRequest(payload: CreateRequestPayload): QueuedRequestItem {
  const queue = loadOfflineQueue();
  const item: QueuedRequestItem = {
    localId: `offline-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    queuedAt: new Date().toISOString(),
    payload,
  };
  queue.push(item);
  saveOfflineQueue(queue);
  return item;
}
