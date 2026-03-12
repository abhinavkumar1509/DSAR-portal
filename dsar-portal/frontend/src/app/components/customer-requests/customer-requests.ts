import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'customer-requests',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './customer-requests.html'
})
export class CustomerRequests implements OnInit {

  requests: any[] = [];
  errorMessage = '';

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
      'http://localhost:8080/api/dsar/requests/my',
      { headers: this.auth.getAuthHeader() }
    ).subscribe({
      next: (data) => {
        this.requests = data;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Error loading requests';
      }
    });
  }
}