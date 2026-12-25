import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

@Component({
  selector: 'app-mes-reservations',
  imports: [DatePipe, RouterLink],
  templateUrl: './mes-reservations.html',
  styleUrl: './mes-reservations.css',
})
export class MesReservations {
  protected readonly evenements = inject(Evenements);
  protected readonly reservations = inject(Reservations);

  // Titre du dernier événement annulé, pour afficher un message.
  protected readonly titreAnnule = signal('');

  protected annuler(id: number, titre: string): void {
    this.reservations.annuler(id);
    this.titreAnnule.set(titre);
  }
}
