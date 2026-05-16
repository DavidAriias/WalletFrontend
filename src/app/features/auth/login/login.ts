import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';

import { AuthService } from '../../../shared/services/auth-service';
import { AppRoutes } from '../../../config/constants/app-routes';
import { StorageKeys } from '../../../config/constants/storage';
import { AppStorage } from '../../../helpers/app_storage.helper';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export default class Login {

  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);

  loginError = false;
  loading = false;

  loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  async onSubmit(): Promise<void> {
    if (this.loginForm.invalid) return;

    this.loading = true;
    this.loginError = false;

    try {
      const response = await firstValueFrom(
        this.authService.login(this.loginForm.getRawValue())
      );

      AppStorage.set(StorageKeys.AUTH, response)
      
      this.router.navigateByUrl(
        AppRoutes.USER.PROFILE.slice(1)
      );

    } catch (error) {
      this.loginError = true;
        
    } finally {
      this.loading = false;
    }
  }

  onRegister(): void {
    this.router.navigateByUrl(
      AppRoutes.AUTH.REGISTER.slice(1)
    );
  }
}