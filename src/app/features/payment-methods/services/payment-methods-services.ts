import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiRoutes } from '../../../config/constants/api-routes';
import { environment } from '../../../config/environment';
import { PaymentMethod, CreatePaymentMethod } from '../interfaces/payment.interface';
import { Auth } from '../../../shared/interfaces/login.interface';
import { PaginatedResponse } from '../../../shared/interfaces/paginate.interface';


@Injectable({
  providedIn: 'root',
})
export class PaymentMethodsService {

  private readonly http = inject(HttpClient);

  getAll(
    auth: Auth,
    page: number,
    pageSize: number,
    type?: string,
    status?: string
  ): Observable<PaginatedResponse<PaymentMethod>> {
    return this.http.get<PaginatedResponse<PaymentMethod>>(
      environment.apiUrl + ApiRoutes.PAYMENT_METHODS.BASE,
      {
        headers: {
          Authorization: `Bearer ${auth.access_token}`
        },
        params: {
          page,
          page_size: pageSize,
          ...(type && { type }),
          ...(status && { status }),
        },
      }
    );
  }

  getById(auth: Auth, id: number): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>(
      environment.apiUrl + ApiRoutes.PAYMENT_METHODS.detail(id),
      {
        headers: {
          Authorization: `Bearer ${auth.access_token}`
        }
      }
    );
  }

  create(auth: Auth, data: CreatePaymentMethod): Observable<PaymentMethod> {
    return this.http.post<PaymentMethod>(
      environment.apiUrl + ApiRoutes.PAYMENT_METHODS.BASE,
      data,
      {
        headers: {
          Authorization: `Bearer ${auth.access_token}`
        }
      }
    );
  }

  delete(auth: Auth, id: number): Observable<void> {
    return this.http.delete<void>(
      environment.apiUrl + ApiRoutes.PAYMENT_METHODS.detail(id),
      {
        headers: {
          Authorization: `Bearer ${auth.access_token}`
        }
      }
    );
  }
}