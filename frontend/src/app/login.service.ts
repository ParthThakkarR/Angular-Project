import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private apiUrl = 'http://localhost:5000/api/users'; 
  private loginStatus = new BehaviorSubject<boolean>(this.isLoggedIn());

  constructor(private http: HttpClient) {}

  //  Login
  login(credentials: { email: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials);
  }

  // Register
  register(userData: { firstName: string; lastName: string; email: string; password: string; phone: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, userData);
  }

  //  Store Token
  setToken(token: string) {
    localStorage.setItem('token', token);
    this.loginStatus.next(true); 
  }

  //  Retrieve Token
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  //  Extract User ID from Token
  getUserId(): string | null {
    const token = this.getToken();
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1])); // Decode JWT
        return payload.userId || null;
      } catch (error) {
        console.error('Invalid token:', error);
        return null;
      }
    }
    return null;
  }

  //  Logout
  logout() {
    localStorage.removeItem('token');
    this.loginStatus.next(false); 
  }

  //  Check if User is Logged In
  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  //  Get Login Status as Observable
  getLoginStatus(): Observable<boolean> {
    return this.loginStatus.asObservable();
  }
}
