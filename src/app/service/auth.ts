import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { userLogin, userRegister, userToken } from '../../mtavari';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
 
  readonly ApiUrl = 'https://api.everrest.educata.dev';

  constructor(readonly http: HttpClient) {}

  register(user: userRegister): Observable<any> {
    return this.http.post<any>(`${this.ApiUrl}/auth/sign_up`, user);
  }

  login(user: userLogin): Observable<any> {
    return this.http.post<any>(`${this.ApiUrl}/auth/sign_in`, user);
  }

  setTokens(access: string, refresh: string): void {
    localStorage.setItem('access_token', access);
    localStorage.setItem('refresh_token', refresh);
  }

  getAccessToken(): string | null {
    return localStorage.getItem('access_token');
  }

  getRefreshToken(): string | null {
    return localStorage.getItem('refresh_token');
  }

  removeTokens(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  }

  isLoggedIn(): boolean {
    return !!this.getAccessToken();
  }
}
