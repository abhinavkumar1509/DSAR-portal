import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DsarRequest, RequestStatus } from '../models/dsar-request.model';
import { AuditLog } from '../models/audit-log.model';

@Injectable({
  providedIn: 'root'
})
export class DsarService {
  private readonly baseUrl = 'http://localhost:8080/api/dsar';

  constructor(private http: HttpClient) {}

  private buildHeaders(username: string, password: string): HttpHeaders {
    const token = btoa(`${username}:${password}`);
    return new HttpHeaders({
      Authorization: `Basic ${token}`,
      'Content-Type': 'application/json'
    });
  }

  createRequest(request: DsarRequest, username: string, password: string): Observable<DsarRequest> {
    return this.http.post<DsarRequest>(
      `${this.baseUrl}/requests`,
      request,
      { headers: this.buildHeaders(username, password) }
    );
  }

  getMyRequests(username: string, password: string): Observable<DsarRequest[]> {
    return this.http.get<DsarRequest[]>(
      `${this.baseUrl}/requests/my`,
      { headers: this.buildHeaders(username, password) }
    );
  }

  getAllRequests(username: string, password: string): Observable<DsarRequest[]> {
    return this.http.get<DsarRequest[]>(
      `${this.baseUrl}/requests`,
      { headers: this.buildHeaders(username, password) }
    );
  }

  updateStatus(id: number, status: RequestStatus, username: string, password: string): Observable<DsarRequest> {
    return this.http.put<DsarRequest>(
      `${this.baseUrl}/requests/${id}/status`,
      { status },
      { headers: this.buildHeaders(username, password) }
    );
  }

  getAuditLogs(username: string, password: string): Observable<AuditLog[]> {
    return this.http.get<AuditLog[]>(
      `${this.baseUrl}/audit-logs`,
      { headers: this.buildHeaders(username, password) }
    );
  }
}