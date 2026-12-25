import { Routes } from '@angular/router';

import { Liste } from './pages/liste/liste';

export const routes: Routes = [
  { path: '', redirectTo: 'evenements', pathMatch: 'full' },
  { path: 'evenements', component: Liste, title: 'Événements · EventHub' },

  // Route joker : elle accepte toutes les URL, elle doit donc rester la dernière.
  {
    path: '**',
    loadComponent: () => import('./pages/introuvable/introuvable').then((m) => m.Introuvable),
    title: 'Page introuvable · EventHub',
  },
];
