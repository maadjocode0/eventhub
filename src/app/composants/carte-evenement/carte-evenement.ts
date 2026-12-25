import { DatePipe } from '@angular/common';
import { Component, computed, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Evenement } from '../../modeles/evenement';
import { EtatPlaces } from '../../pipes/etat-places';
import { Evenements } from '../../services/evenements';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';

@Component({
  selector: 'app-carte-evenement',
  imports: [BadgeCategorie, DatePipe, EtatPlaces, RouterLink],
  templateUrl: './carte-evenement.html',
  styleUrl: './carte-evenement.css',
})
export class CarteEvenement {
  private readonly service = inject(Evenements);

  // Entrées : données envoyées par le parent.
  readonly evenement = input.required<Evenement>();
  readonly estFavori = input(false);

  // Sortie : prévient le parent du clic, en lui donnant l'id de l'événement.
  readonly favoriClique = output<number>();

  protected readonly estTermine = computed(() => this.service.estTermine(this.evenement()));
  protected readonly places = computed(() => this.service.placesRestantes(this.evenement()));
}
