import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { ApiRoutes } from '../../config/constants/api-routes';
import { environment } from '../../config/environment';
import { Auth, LoginRequest } from '../interfaces/login.interface';
import { RegisterRequest } from '../interfaces/register.interface';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);

  private readonly baseUrl = environment.apiUrl;

  login(payload: LoginRequest): Observable<Auth> {
    return this.http
      .post<Auth>(
        this.baseUrl + ApiRoutes.AUTH.LOGIN,
        payload
      )
  }

  register(payload: RegisterRequest): Observable<void> {
    return this.http.post<void>(
      this.baseUrl + ApiRoutes.AUTH.REGISTER,
      payload
    );
  }

}
