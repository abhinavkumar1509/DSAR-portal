import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'create-request',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-request.html'
})
export class CreateRequest {

  request = {
    customerName: '',
    email: '',
    requestType: 'ACCESS',
    description: ''
  };

  successMessage = '';
  errorMessage = '';

  constructor(
    private http: HttpClient,
    private auth: AuthService
  ) {}

  submitRequest(): void {
    this.successMessage = '';
    this.errorMessage = '';

    this.http.post(
      'http://localhost:8080/api/dsar/requests',
      this.request,
      { headers: this.auth.getAuthHeader() }
    ).subscribe({
      next: () => {
        this.successMessage = 'Request submitted successfully';
        this.request = {
          customerName: '',
          email: '',
          requestType: 'ACCESS',
          description: ''
        };
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Error submitting request';
      }
    });
  }
}