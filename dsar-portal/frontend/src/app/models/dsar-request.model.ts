export type RequestType = 'ACCESS' | 'DELETE' | 'CORRECT';
export type RequestStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'COMPLETED';

export interface DsarRequest {
  id?: number;
  customerName: string;
  email: string;
  requestType: RequestType;
  description: string;
  status?: RequestStatus;
  submittedBy?: string;
  createdAt?: string;
  updatedAt?: string;
}