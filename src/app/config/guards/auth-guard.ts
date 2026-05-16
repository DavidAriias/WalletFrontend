import { inject } from '@angular/core';
import {
  CanActivateFn,
  Router
} from '@angular/router';

import { AppRoutes } from '../constants/app-routes';
import { StorageKeys } from '../constants/storage';
import { AppStorage } from '../../helpers/app_storage.helper';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);

  const token = AppStorage.get(StorageKeys.AUTH);

  if (token) {
    return true;
  }

  return router.createUrlTree([
    AppRoutes.AUTH.LOGIN
  ]);
};