import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authFeatureDisabledGuard: CanMatchFn = () => {
  const router = inject(Router);
  return router.createUrlTree(['/']);
};

export const superAdminGuard: CanMatchFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isAuthenticated() && auth.getRole() === 'SUPER_ADMIN') {
    return true;
  }
  return router.createUrlTree(['/']);
};