import { DatePipe } from '@angular/common';
import { Component, computed, inject, input, numberAttribute } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import { EtatPlaces } from '../../pipes/etat-places';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

@Component({
  selector: 'app-detail',
  imports: [BadgeCategorie, DatePipe, EtatPlaces, RouterLink],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail {
  protected readonly service = inject(Evenements);
  private readonly reservations = inject(Reservations);

  // Rempli par le Router avec le :id de l'URL.
  // L'URL contient du texte : numberAttribute convertit '3' en 3.
  readonly id = input.required({ transform: numberAttribute });

  // undefined si aucun événement ne porte cet id.
  protected readonly evenement = computed(() => this.service.trouverParId(this.id()));
  protected readonly estDejaInscrit = computed(() => this.reservations.estDejaInscrit(this.id()));
}
