import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';

import { AppRoutes } from '../../../config/constants/app-routes';
import { AuthService } from '../../../shared/services/auth-service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export default class Register {

  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);

  registerError = false;
  loading = false;

  registerForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  async onSubmit(): Promise<void> {
    if (this.registerForm.invalid) return;

    this.loading = true;
    this.registerError = false;

    try {
      await firstValueFrom(
        this.authService.register(
          this.registerForm.getRawValue()
        )
      );

      this.router.navigateByUrl(
        AppRoutes.AUTH.LOGIN.slice(1)
      );

    } catch (error) {
      this.registerError = true;

    } finally {
      this.loading = false;
    }
  }

  onLogin(): void {
    this.router.navigateByUrl(
      AppRoutes.AUTH.LOGIN.slice(1)
    );
  }
}