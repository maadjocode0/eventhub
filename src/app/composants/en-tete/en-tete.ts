import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';

@Component({
  selector: 'app-en-tete',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './en-tete.html',
  styleUrl: './en-tete.css',
})
export class EnTete {
  private readonly router = inject(Router);
  protected readonly session = inject(Session);
  protected readonly reservations = inject(Reservations);

  // Retour à la liste : la page actuelle est peut-être réservée aux utilisateurs connectés.
  protected deconnecter(): void {
    this.session.deconnecter();
    this.router.navigate(['/evenements']);
  }
}
