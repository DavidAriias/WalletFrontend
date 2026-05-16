import { Routes } from '@angular/router';

import { AppRoutes } from './config/constants/app-routes';
import { authGuard } from './config/guards/auth-guard';
import Login from './features/auth/login/login.js';
import Register from './features/auth/register/register';
import { Profile } from './features/user/profile/profile';
import { Create } from './features/payment-methods/create/create';
import { List } from './features/payment-methods/list/list';
import { Detail } from './features/payment-methods/detail/detail';

export const routes: Routes = [
  // Redirect inicial
  {
    path: '',
    redirectTo: AppRoutes.AUTH.LOGIN.slice(1),
    pathMatch: 'full',
  },

  // Auth
  {
    path: AppRoutes.AUTH.LOGIN.slice(1),
    component: Login,
  },
  {
    path: AppRoutes.AUTH.REGISTER.slice(1),
    component: Register
  },

  // Usuario
  {
    path: AppRoutes.USER.PROFILE.slice(1),
    component: Profile,
    canActivate: [authGuard],
  },

  // Payment Methods
  {
    path: AppRoutes.PAYMENT_METHODS.LIST.slice(1),
    component: List,
    canActivate: [authGuard],
  },
  {
    path: AppRoutes.PAYMENT_METHODS.CREATE.slice(1),
    component: Create,
    canActivate: [authGuard],
  },
  {
    path: 'payment-methods/:id',
    component: Detail,
    canActivate: [authGuard],
  },

  // Ruta no encontrada
  {
    path: '**',
    redirectTo: AppRoutes.AUTH.LOGIN.slice(1),
  },
];