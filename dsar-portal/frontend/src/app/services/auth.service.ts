import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  login(username: string, password: string) {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('username', username);
      sessionStorage.setItem('password', password);
    }
  }

  logout() {
    if (typeof window !== 'undefined') {
      sessionStorage.clear();
    }
  }

  isLoggedIn(): boolean {
    if (typeof window === 'undefined') {
      return false;
    }
    return sessionStorage.getItem('username') !== null;
  }

  getUsername(): string {
    if (typeof window === 'undefined') {
      return '';
    }
    return sessionStorage.getItem('username') || '';
  }

  getRole(): string {
    const username = this.getUsername();
    return username === 'admin' ? 'ADMIN' : 'USER';
  }

  getAuthHeader(): { [header: string]: string } {
    if (typeof window === 'undefined') {
      return {};
    }

    const username = sessionStorage.getItem('username');
    const password = sessionStorage.getItem('password');

    if (!username || !password) {
      return {};
    }

    return {
      Authorization: 'Basic ' + btoa(username + ':' + password)
    };
  }
}