// src/app/guards/auth.guards.ts
import { inject } from '@angular/core';
import { CanActivateFn, CanMatchFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { environment } from '../../environments/environment';

export const featureDisabledGuard: CanMatchFn = () => {
  const router = inject(Router);
  return router.createUrlTree(['/']);
};

export const superAdminKeyGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const key = route.paramMap.get('secretKey');
  const expectedKey = (environment as { superAdminEntryKey?: string }).superAdminEntryKey;

  if (expectedKey && key === expectedKey) {
    return true;
  }
  return router.createUrlTree(['/']);
};

export const superAdminGuard: CanMatchFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isAuthenticated() && auth.getRole() === 'SUPER_ADMIN') {
    return true;
  }
  return router.createUrlTree(['/login']);
};