import { computed, inject, signal, Service } from '@angular/core';
import { CredentialsDto } from '../dto/credentials.dto';
import { LoginResponseDto } from '../dto/login-response.dto';
import { HttpClient } from '@angular/common/http';
import { API } from '../../../config/api.config';
import { Observable, tap } from 'rxjs';

export interface AuthUser {
  id: number;
  email: string;
}

@Service()
export class AuthService {
  private http = inject(HttpClient);
  readonly #user = signal<AuthUser | null>(this.readStoredUser());
  readonly user = this.#user.asReadonly();
  readonly isAuthenticated = computed(() => this.#user() !== null);

  login(credentials: CredentialsDto): Observable<LoginResponseDto> {
    return this.http.post<LoginResponseDto>(API.login, credentials).pipe(
      tap((response) => {
        const user: AuthUser = {
          id: response.userId,
          email: credentials.email,
        };
        localStorage.setItem('token', response.id);
        localStorage.setItem('auth-user', JSON.stringify(user));
        this.#user.set(user);
      })
    );
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('auth-user');
    this.#user.set(null);
  }

  private readStoredUser(): AuthUser | null {
    const token = localStorage.getItem('token');
    const rawUser = localStorage.getItem('auth-user');

    if (!token || !rawUser) {
      return null;
    }

    // Bash net2akdou ennou l user msavi bess7i7, bach ma yaamlelnech erreuret btaa type
    try {
      const user: unknown = JSON.parse(rawUser);
      if (
        typeof user === 'object' &&
        user !== null &&
        'id' in user &&
        'email' in user &&
        typeof user.id === 'number' &&
        typeof user.email === 'string'
      ) {
        return user as AuthUser;
      }
    } catch {
      localStorage.removeItem('auth-user'); // itha JSON ghalet w na7na parsineh
    }

    return null;
  }
}
