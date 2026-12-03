export type RequestType = 'PPE' | 'Document' | 'Other';

export type UrgencyLevel = 'Normal' | 'Urgent' | 'Critical';

export type RequestStatus = 'Pending' | 'Approved' | 'Rejected' | 'Fulfilled';

export interface UserProfile {
  name: string;
  department: string;
  whatsAppNumber: string;
}

export interface CreateRequestPayload {
  requestType: RequestType;
  itemName: string;
  quantity: number;
  urgency: UrgencyLevel;
  requesterName: string;
  department: string;
  whatsAppNumber?: string;
  notes?: string;
}

export interface HsseRequest {
  id: number;
  requestType: RequestType;
  itemName: string;
  quantity: number;
  urgency: UrgencyLevel;
  requesterName: string;
  department: string;
  whatsAppNumber?: string | null;
  notes?: string | null;
  status: RequestStatus;
  createdAt: string;
  updatedAt: string;
}

export interface QueuedRequestItem {
  localId: string;
  queuedAt: string;
  payload: CreateRequestPayload;
}

export type AppView = 'form' | 'status' | 'admin';
