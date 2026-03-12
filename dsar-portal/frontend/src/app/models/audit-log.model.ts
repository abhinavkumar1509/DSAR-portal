export interface AuditLog {
  id: number;
  action: string;
  performedBy: string;
  requestId: number;
  timestamp: string;
  details: string;
}