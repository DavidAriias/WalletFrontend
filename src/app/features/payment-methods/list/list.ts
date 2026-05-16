import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { AppRoutes } from '../../../config/constants/app-routes';
import { Router } from '@angular/router';
import { PaymentMethodsService } from '../services/payment-methods-services';
import { Auth } from '../../../shared/interfaces/login.interface';
import { User } from '../../../shared/interfaces/user.interface';
import { AppStorage } from '../../../helpers/app_storage.helper';
import { StorageKeys } from '../../../config/constants/storage';
import { PaymentMethod } from '../interfaces/payment.interface';
import { firstValueFrom } from 'rxjs';
import { PaymentMethodType, TYPE_LABEL } from '../../../shared/interfaces/type_account.interface';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list',
  imports: [FormsModule],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit {

  private readonly router = inject(Router);

  private readonly paymentMethodsService = inject(PaymentMethodsService);
  private readonly cdr = inject(ChangeDetectorRef);

  auth: Auth | null = null;

  paymentMethods: PaymentMethod[] = [];
  page = 1;
  pageSize = 3;
  total = 0;

  typeFilter: string | null = null;
  statusFilter: string | null = null;

  loading = false;
  error = false;

  ngOnInit(): void {
    this.auth = AppStorage.get(StorageKeys.AUTH)
    this.loadPaymentMethods()
  }

  async loadPaymentMethods(): Promise<void> {
    this.loading = true;
    this.error = false;
  
    try {
      const res = await firstValueFrom(
        this.paymentMethodsService.getAll(
          this.auth!!,
          this.page,
          this.pageSize,
          this.typeFilter ?? undefined,
          this.statusFilter ?? undefined
        )
      );
  
      this.paymentMethods = res.items;
      this.total = res.total;
  
    } catch {
      this.error = true;
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  getTypeLabel(type: string): string {
    return TYPE_LABEL[type as PaymentMethodType] ?? type;
  }

  getPages(): number {
    return Math.ceil(this.total / this.pageSize) 
  }

  onBack(): void {
    this.router.navigateByUrl(
      AppRoutes.USER.PROFILE.slice(1)
    );
  }

  onCreate(): void {
    this.router.navigateByUrl(
      AppRoutes.PAYMENT_METHODS.CREATE.slice(1)
    );
  }

  onViewDetail(id: number): void {
    this.router.navigateByUrl(
      AppRoutes.PAYMENT_METHODS.detail(id).slice(1)
    );
  }


}
