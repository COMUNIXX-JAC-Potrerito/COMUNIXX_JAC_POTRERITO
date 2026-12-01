import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthService } from '../services/auth.service';

// Exige solo sesión iniciada (cualquier rol). Para vistas del ciudadano como "Mis PQRS".
// A diferencia de authGuard, NO requiere ser dignatario.
export const sesionGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (!auth.getToken()) {
    router.navigate(['/login']);
    return false;
  }
  return true;
};
