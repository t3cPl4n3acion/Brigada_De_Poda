import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { from, map } from 'rxjs';

import { environment } from '../../environments/environment';
import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (!environment.auth.enabled) return router.createUrlTree(['/']);

  if (auth.isAuthenticated()) {
    return auth.isAdministrator() ? true : router.createUrlTree(['/']);
  }

  return from(auth.restoreSession()).pipe(
    map((restored) => {
      if (restored && auth.isAdministrator()) return true;
      auth.logout();
      return router.createUrlTree([environment.auth.loginRoute]);
    })
  );
};
