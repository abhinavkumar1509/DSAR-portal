import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.html'
})
export class AdminDashboard implements OnInit {

  requests: any[] = [];
  errorMessage = '';
  successMessage = '';

  constructor(
    private http: HttpClient,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.loadRequests();
  }

  loadRequests(): void {
    this.errorMessage = '';
    this.http.get<any[]>(
      'http://localhost:8080/api/dsar/requests',
      { headers: this.auth.getAuthHeader() }
    ).subscribe({
      next: (data) => {
        this.requests = data;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Error loading admin requests';
      }
    });
  }

  updateStatus(id: number, status: string): void {
    this.successMessage = '';
    this.errorMessage = '';

    this.http.put(
      `http://localhost:8080/api/dsar/requests/${id}/status`,
      { status },
      { headers: this.auth.getAuthHeader() }
    ).subscribe({
      next: () => {
        this.successMessage = `Request ${id} updated to ${status}`;
        this.loadRequests();
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Error updating request status';
      }
    });
  }
}