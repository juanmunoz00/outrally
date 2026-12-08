import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface AuthResponse {
  token: string;
  email: string;
  firstName: string;
  role: string;
  mustChangePassword: boolean;
}

export interface CurrentUser {
  email: string;
  firstName: string;
  role: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private url = `${environment.apiUrl}/api/auth`;
  currentUser = signal<CurrentUser | null>(null);

  constructor(private http: HttpClient) {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    if (token && user) this.currentUser.set(JSON.parse(user));
  }

  register(username: string, email: string, firstName: string, lastName: string): Observable<any> {
    return this.http.post(`${this.url}/register`, { username, email, firstName, lastName });
  }

  login(username: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.url}/login`, { username, password }).pipe(
      tap(res => this.setSession(res))
    );
  }

  setSession(res: AuthResponse): void {
    localStorage.setItem('token', res.token);
    localStorage.setItem('user', JSON.stringify({ email: res.email, firstName: res.firstName, role: res.role }));
    this.currentUser.set({ email: res.email, firstName: res.firstName, role: res.role });
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.currentUser.set(null);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}