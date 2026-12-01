import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const role = route.queryParams['role'];
  const router = inject(Router);
  if (role == 'manager' || role == 'agent') {
    return true;
  }

  return router.navigate(['/']);
};
