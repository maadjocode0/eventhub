import { DatePipe } from '@angular/common';
import { Component, computed, inject, input, numberAttribute, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { EtatPlaces } from '../../pipes/etat-places';
import { Evenements } from '../../services/evenements';
import { PLACES_MAX_PAR_RESERVATION, Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';

@Component({
  selector: 'app-reservation',
  imports: [DatePipe, EtatPlaces, ReactiveFormsModule, RouterLink],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css',
})
export class Reservation implements OnInit {
  protected readonly service = inject(Evenements);
  private readonly reservations = inject(Reservations);
  private readonly session = inject(Session);

  // Rempli par le Router avec le :id de l'URL.
  readonly id = input.required({ transform: numberAttribute });

  protected readonly evenement = computed(() => this.service.trouverParId(this.id()));
  protected readonly estDejaInscrit = computed(() => this.reservations.estDejaInscrit(this.id()));

  protected readonly placesMax = PLACES_MAX_PAR_RESERVATION;
  // Id de l'événement qui vient d'être réservé. On garde l'id et non un simple booléen, car
  // Angular réutilise cette page si on passe d'un événement à un autre.
  protected readonly idConfirme = signal<number | null>(null);
  protected readonly estRefusee = signal(false);

  protected readonly formulaire = new FormGroup({
    nomComplet: new FormControl(this.session.utilisateur()?.nom ?? '', {
      nonNullable: true,
      validators: [Validators.required, nomComplet],
    }),
    telephone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^\d{8}$/)],
    }),
    nbPlaces: new FormControl(1, {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.min(1),
        Validators.max(PLACES_MAX_PAR_RESERVATION),
        Validators.pattern(/^\d+$/),
      ],
    }),
    reglement: new FormControl(false, {
      nonNullable: true,
      validators: [Validators.requiredTrue],
    }),
  });

  // L'id n'est connu qu'ici, pas dans le constructeur : on ajoute donc
  // maintenant le validateur qui dépend de l'événement.
  ngOnInit(): void {
    const evenement = this.evenement();
    if (evenement) {
      const placesRestantes = this.service.placesRestantes(evenement);
      this.formulaire.controls.nbPlaces.addValidators(placesDisponibles(placesRestantes));
      this.formulaire.controls.nbPlaces.updateValueAndValidity();
    }
  }

  protected reserver(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const { nomComplet, telephone, nbPlaces } = this.formulaire.getRawValue();
    const reussie = this.reservations.reserver(this.id(), nbPlaces, nomComplet.trim(), telephone);
    if (reussie) {
      this.idConfirme.set(this.id());
    }
    this.estRefusee.set(!reussie);
  }
}
