import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../../environments/environment';

export interface LoginResponse {
  token: string;
  expiresIn: number;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly api = `${environment.apiBaseUrl}/api/auth`;
  private readonly isBrowser: boolean;

  private loggedIn = new BehaviorSubject<boolean>(false);
  isLoggedIn$ = this.loggedIn.asObservable();

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
    if (this.isBrowser) {
      this.loggedIn.next(this.isAuthenticated());
    }
  }

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.api}/login`, { email, password }).pipe(
      tap((res) => {
        if (this.isBrowser) {
          localStorage.setItem('token', res.token);
          localStorage.setItem('role', res.role);
          if (res.expiresIn) {
            localStorage.setItem('expiresAt', String(Date.now() + res.expiresIn));
          }
        }
        this.loggedIn.next(true);
      })
    );
  }

  register(payload: any) {
    return this.http.post(`${this.api}/register`, payload);
  }

  logout() {
    if (this.isBrowser) {
      localStorage.removeItem('token');
      localStorage.removeItem('role');
      localStorage.removeItem('expiresAt');
    }
    this.loggedIn.next(false);
  }

  hasToken(): boolean {
    if (!this.isBrowser) return false;
    return !!localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    if (!this.hasToken()) return false;
    const expiresAt = Number(localStorage.getItem('expiresAt') || 0);
    if (expiresAt > 0 && Date.now() > expiresAt) {
      this.logout();
      return false;
    }
    return true;
  }

  getRole(): string | null {
    if (!this.isBrowser) return null;
    return localStorage.getItem('role');
  }

  getToken(): string | null {
    if (!this.isBrowser) return null;
    return localStorage.getItem('token');
  }
}