import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { Session } from '../services/session';

// Réserve la page aux organisateurs. Un étudiant est renvoyé vers la liste.
// S'utilise après authGuard, qui s'occupe des visiteurs non connectés.
export const organisateurGuard: CanActivateFn = () => {
  if (inject(Session).role() === 'organisateur') {
    return true;
  }
  return inject(Router).createUrlTree(['/evenements']);
};
