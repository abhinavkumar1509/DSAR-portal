import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'audit-logs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './audit-logs.html'
})
export class AuditLogs implements OnInit {

  logs: any[] = [];
  errorMessage = '';

  constructor(
    private http: HttpClient,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.loadLogs();
  }

  loadLogs(): void {
    this.errorMessage = '';

    this.http.get<any[]>(
      'http://localhost:8080/api/dsar/audit-logs',
      { headers: this.auth.getAuthHeader() }
    ).subscribe({
      next: (data) => {
        this.logs = data;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Error loading audit logs';
      }
    });
  }
}