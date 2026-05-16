import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';

import { PaymentMethodsService } from '../services/payment-methods-services';
import { PaymentMethod } from '../interfaces/payment.interface';
import { AppRoutes } from '../../../config/constants/app-routes';
import { Auth } from '../../../shared/interfaces/login.interface';
import { AppStorage } from '../../../helpers/app_storage.helper';
import { StorageKeys } from '../../../config/constants/storage';
import { PaymentMethodType, TYPE_LABEL } from '../../../shared/interfaces/type_account.interface';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail implements OnInit {

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(PaymentMethodsService);
  private readonly cdr = inject(ChangeDetectorRef);


  deactivating = false;
  paymentMethod: PaymentMethod | null = null;
  auth: Auth | null = null;
  loading = false;
  error = false;

  ngOnInit(): void {
    this.auth = AppStorage.get(StorageKeys.AUTH)
    this.loadDetail();
  }

  async loadDetail(): Promise<void> {
    this.loading = true;
    this.error = false;

    try {
      const id = Number(this.route.snapshot.paramMap.get('id'));

      this.paymentMethod = await firstValueFrom(
        this.service.getById(this.auth!!,id)
      );


    } catch {
      this.error = true;
    } finally {
      this.loading = false;
      this.cdr.detectChanges()
    }
  }

  async onDeactivate(): Promise<void> {
    if (!this.paymentMethod) return;
  
    const confirmDelete = confirm(
      '¿Seguro que deseas desactivar este método de pago?'
    );
  
    if (!confirmDelete) return;
  
    this.deactivating = true;
  
    try {
      await firstValueFrom(
        this.service.delete(this.auth!!,this.paymentMethod.id)
      );
  
      // update UI sin recargar
      this.paymentMethod = {
        ...this.paymentMethod,
        is_active: false,
      };
  
    } catch (error) {
      this.error = true;
    } finally {
      this.deactivating = false;
      this.cdr.detectChanges()
    }
  }

  getTypeLabel(type: string): string {
    return TYPE_LABEL[type as PaymentMethodType] ?? type;
  }

  onBack(): void {
    this.router.navigateByUrl(
      AppRoutes.PAYMENT_METHODS.LIST.slice(1)
    );
  }
}