import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { from, map } from 'rxjs';

import { environment } from '../../environments/environment';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route) => {
  if (!environment.auth.enabled) return true;

  const auth = inject(AuthService);
  const router = inject(Router);
  const requiredPermissions = normalizePermissions(route.data['permissions']);

  if (auth.isAuthenticated()) {
    return auth.hasAnyPermission(requiredPermissions) ? true : router.createUrlTree(['/']);
  }

  return from(auth.restoreSession()).pipe(
    map((restored) => {
      if (restored && auth.hasAnyPermission(requiredPermissions)) return true;
      auth.logout();
      return router.createUrlTree([environment.auth.loginRoute]);
    })
  );
};

function normalizePermissions(value: unknown): string[] {
  if (!value) return [];
  if (Array.isArray(value)) return value.map(String);
  return [String(value)];
}
