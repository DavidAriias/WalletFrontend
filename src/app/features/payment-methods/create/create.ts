import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';

import { AppRoutes } from '../../../config/constants/app-routes';
import { PaymentMethodsService } from '../services/payment-methods-services';
import { Auth } from '../../../shared/interfaces/login.interface';
import { AppStorage } from '../../../helpers/app_storage.helper';
import { StorageKeys } from '../../../config/constants/storage';
import { TYPE_MAP } from '../../../shared/interfaces/type_account.interface';

@Component({
  selector: 'app-create-payment-method',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './create.html',
  styleUrl: './create.css',
})
export class Create implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly paymentService = inject(PaymentMethodsService);

  auth : Auth | null = null
  
  loading = false;
  error = false;


  form = this.fb.group({
    type: ['Tarjeta', Validators.required],
    alias: ['', Validators.required],
    institution: ['', Validators.required],
    currency: ['', Validators.required],
    identifier: ['', Validators.required],
  });

  ngOnInit(): void {
   this.auth = AppStorage.get(StorageKeys.AUTH)
  }

  async onSubmit(): Promise<void> {
    if (this.form.invalid) return;
  
    this.loading = true;
    this.error = false;
  
    try {
      const raw = this.form.value;
  
      const payload = {
        type: TYPE_MAP[raw.type as string],
        alias: raw.alias ?? '',
        institution: raw.institution ?? '',
        currency: raw.currency ?? '',
        identifier: raw.identifier ?? '',
      };
  
      await firstValueFrom(
        this.paymentService.create(this.auth!!,payload)
      );
  
      this.router.navigateByUrl(
        AppRoutes.PAYMENT_METHODS.LIST.slice(1)
      );
  
    } catch {
      this.error = true;
    } finally {
      this.loading = false;
    }
  }

  onBack(): void {
    this.router.navigateByUrl(
      AppRoutes.PAYMENT_METHODS.LIST.slice(1)
    );
  }
}