import { Location } from '@angular/common';
import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';

export const editAuthGuard: CanActivateFn = (route, state) => {
  const role = route.queryParams['role'];
  const location = inject(Location);
  if (role == 'manager') {
    return true;
  }
  location.back();
  return false;
};
