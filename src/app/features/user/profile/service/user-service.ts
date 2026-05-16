import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiRoutes } from '../../../../config/constants/api-routes';
import { StorageKeys } from '../../../../config/constants/storage';
import { environment } from '../../../../config/environment';
import { User } from '../../../../shared/interfaces/user.interface';
import { Auth } from '../../../../shared/interfaces/login.interface';



@Injectable({
  providedIn: 'root',
})
export class UserService {

  private readonly http = inject(HttpClient);

  getProfile(auth: Auth): Observable<User> {
    return this.http.get<User>(
      environment.apiUrl + ApiRoutes.USER.PROFILE,
      {
        headers: {
          Authorization: `Bearer ${auth.access_token}`
        }
      }
    );
  }
}