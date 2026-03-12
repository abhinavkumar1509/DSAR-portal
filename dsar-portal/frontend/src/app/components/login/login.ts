import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html'
})
export class Login {
  username = '';
  password = '';
  errorMessage = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  login(): void {
    this.errorMessage = '';

    if (
      (this.username === 'user' && this.password === 'user123') ||
      (this.username === 'admin' && this.password === 'admin123')
    ) {
      this.auth.login(this.username, this.password);

      if (this.username === 'admin') {
        this.router.navigate(['/admin']);
      } else {
        this.router.navigate(['/customer-requests']);
      }
    } else {
      this.errorMessage = 'Invalid username or password';
    }
  }
}