import { Routes } from '@angular/router';

import { authGuard } from './guards/auth-guard';
import { organisateurGuard } from './guards/organisateur-guard';
import { Liste } from './pages/liste/liste';

export const routes: Routes = [
  { path: '', redirectTo: 'evenements', pathMatch: 'full' },

  // Seule page chargée directement : c'est la page d'accueil.
  { path: 'evenements', component: Liste, title: 'Événements · EventHub' },

  // loadComponent : le code de la page est téléchargé à la première visite.
  {
    path: 'evenements/:id',
    loadComponent: () => import('./pages/detail/detail').then((m) => m.Detail),
    title: 'Détail · EventHub',
  },
  {
    path: 'evenements/:id/reserver',
    loadComponent: () => import('./pages/reservation/reservation').then((m) => m.Reservation),
    canActivate: [authGuard],
    title: 'Réserver · EventHub',
  },
  {
    path: 'mes-reservations',
    loadComponent: () =>
      import('./pages/mes-reservations/mes-reservations').then((m) => m.MesReservations),
    canActivate: [authGuard],
    title: 'Mes réservations · EventHub',
  },
  {
    path: 'organisateur/nouveau',
    loadComponent: () =>
      import('./pages/nouvel-evenement/nouvel-evenement').then((m) => m.NouvelEvenement),
    // D'abord « est-il connecté ? », ensuite « est-il organisateur ? ».
    canActivate: [authGuard, organisateurGuard],
    title: 'Nouvel événement · EventHub',
  },
  {
    path: 'connexion',
    loadComponent: () => import('./pages/connexion/connexion').then((m) => m.Connexion),
    title: 'Connexion · EventHub',
  },

  // Route joker : elle accepte toutes les URL, elle doit donc rester la dernière.
  {
    path: '**',
    loadComponent: () => import('./pages/introuvable/introuvable').then((m) => m.Introuvable),
    title: 'Page introuvable · EventHub',
  },
];
