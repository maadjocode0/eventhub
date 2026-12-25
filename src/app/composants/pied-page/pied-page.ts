import { Component, inject } from '@angular/core';

import { Reservations } from '../../services/reservations';

@Component({
  selector: 'app-pied-page',
  templateUrl: './pied-page.html',
  styleUrl: './pied-page.css',
})
export class PiedPage {
  private readonly reservations = inject(Reservations);
  protected readonly annee = new Date().getFullYear();

  // Utile avant une démonstration : efface les réservations et les événements créés.
  protected reinitialiser(): void {
    if (confirm('Effacer les réservations et les événements créés dans ce navigateur ?')) {
      this.reservations.reinitialiser();
    }
  }
}
