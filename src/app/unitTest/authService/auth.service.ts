import { Service } from '@angular/core';

@Service()
export class AuthService {
  authenticated = false;
  isAuthentified(): boolean {
    this.authenticated = !!localStorage.getItem('user');
    return this.authenticated;
  }
}
