import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { User } from '../../../shared/interfaces/user.interface';
import { firstValueFrom, lastValueFrom } from 'rxjs';
import { Auth } from '../../../shared/interfaces/login.interface';
import { AppStorage } from '../../../helpers/app_storage.helper';
import { StorageKeys } from '../../../config/constants/storage';
import { UserService } from './service/user-service';
import { AppRoutes } from '../../../config/constants/app-routes';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {

  private readonly router = inject(Router)
  private readonly userService = inject(UserService);
  private readonly cdr = inject(ChangeDetectorRef);

  
  user: User | null = null;
  auth: Auth | null = null;
  loading = false;
  error = false;

  ngOnInit(): void {
    this.auth = AppStorage.get(StorageKeys.AUTH)
    this.loadProfile();
  }

  async loadProfile(): Promise<void> {
   
    try {

      this.loading = true;
      this.error = false;

      this.user = await lastValueFrom(this.userService
        .getProfile(this.auth!!))

      this.cdr.markForCheck();
      

    } catch (err) {
      this.error = true;

    } finally {
      this.loading = false;
    }
  }

  onGoToPaymentMethods(): void {
    this.router.navigateByUrl(
      AppRoutes.PAYMENT_METHODS.LIST.slice(1)
    );
  }

  onCreatePaymentMethod(): void {
    this.router.navigateByUrl(
      AppRoutes.PAYMENT_METHODS.CREATE.slice(1)
    );
  }

  onLogout() : void {
    AppStorage.remove(StorageKeys.AUTH)
    this.router.navigateByUrl(
      AppRoutes.AUTH.LOGIN.slice(1)
    );
  }
}