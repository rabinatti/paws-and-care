import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Auth } from '../services/auth';

export const guestOnlyGuard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);

  if (auth.estaAutenticado()) {
    auth.logout();
  }
  
  return true;
};
