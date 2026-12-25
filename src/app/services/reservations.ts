import { computed, effect, inject, Service, signal } from '@angular/core';

import { Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';
import { Session } from './session';

export const PLACES_MAX_PAR_RESERVATION = 4;

const CLE_STOCKAGE = 'eventhub.reservations';

// Relit les réservations sauvegardées, ou renvoie une liste vide à la première visite.
function chargerReservations(): Reservation[] {
  const texte = localStorage.getItem(CLE_STOCKAGE);
  if (!texte) {
    return [];
  }
  // En JSON, une date devient du texte : il faut recréer l'objet Date.
  const reservations: Reservation[] = JSON.parse(texte);
  return reservations.map((r) => ({ ...r, dateReservation: new Date(r.dateReservation) }));
}

@Service()
export class Reservations {
  private readonly evenements = inject(Evenements);
  private readonly session = inject(Session);

  private readonly _reservations = signal<Reservation[]>(chargerReservations());
  readonly reservations = this._reservations.asReadonly();

  // Recalculés automatiquement quand les réservations ou l'utilisateur changent.
  readonly mesReservations = computed(() => {
    const email = this.session.utilisateur()?.email;
    return this._reservations().filter((r) => r.email === email);
  });
  readonly nombreDeMesReservations = computed(() => this.mesReservations().length);

  constructor() {
    // Sauvegarde automatique à chaque changement des réservations.
    effect(() => localStorage.setItem(CLE_STOCKAGE, JSON.stringify(this._reservations())));
  }

  estDejaInscrit(evenementId: number): boolean {
    return this.mesReservations().some((r) => r.evenementId === evenementId);
  }

  // Renvoie true si la réservation est enregistrée, false si une règle est violée.
  reserver(evenementId: number, nbPlaces: number, nomComplet: string, telephone: string): boolean {
    const utilisateur = this.session.utilisateur();
    const evenement = this.evenements.trouverParId(evenementId);

    if (!utilisateur || !evenement) {
      return false;
    }
    if (this.evenements.estTermine(evenement) || this.estDejaInscrit(evenementId)) {
      return false;
    }
    if (!this.nbPlacesValide(nbPlaces, this.evenements.placesRestantes(evenement))) {
      return false;
    }

    const ids = this._reservations().map((r) => r.id);
    const nouvelle: Reservation = {
      id: Math.max(0, ...ids) + 1,
      evenementId,
      email: utilisateur.email,
      nomComplet,
      nbPlaces,
      telephone,
      dateReservation: new Date(),
    };
    this._reservations.update((liste) => [...liste, nouvelle]);
    this.evenements.modifierPlacesReservees(evenementId, nbPlaces);
    return true;
  }

  // Un utilisateur ne peut annuler que ses propres réservations.
  annuler(id: number): void {
    const reservation = this.mesReservations().find((r) => r.id === id);
    if (!reservation) {
      return;
    }
    this._reservations.update((liste) => liste.filter((r) => r.id !== id));
    this.evenements.modifierPlacesReservees(reservation.evenementId, -reservation.nbPlaces);
  }

  // Supprime toutes les réservations et remet les événements de départ.
  reinitialiser(): void {
    this._reservations.set([]);
    this.evenements.reinitialiser();
  }

  private nbPlacesValide(nbPlaces: number, placesRestantes: number): boolean {
    return (
      Number.isInteger(nbPlaces) &&
      nbPlaces >= 1 &&
      nbPlaces <= PLACES_MAX_PAR_RESERVATION &&
      nbPlaces <= placesRestantes
    );
  }
}
