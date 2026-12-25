import { Service, signal } from '@angular/core';

import { EVENEMENTS_INITIAUX } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

// Données saisies par l'organisateur : le service ajoute lui-même l'id et placesReservees.
export type NouvelEvenement = Omit<Evenement, 'id' | 'placesReservees'>;

@Service()
export class Evenements {
  private readonly _evenements = signal<Evenement[]>(EVENEMENTS_INITIAUX);
  readonly evenements = this._evenements.asReadonly();

  trouverParId(id: number): Evenement | undefined {
    return this._evenements().find((e) => e.id === id);
  }

  placesRestantes(evenement: Evenement): number {
    return evenement.capacite - evenement.placesReservees;
  }

  estComplet(evenement: Evenement): boolean {
    return this.placesRestantes(evenement) <= 0;
  }

  estTermine(evenement: Evenement): boolean {
    return evenement.date < new Date();
  }

  // Renvoie l'événement créé, pour pouvoir ouvrir sa page de détail.
  ajouter(donnees: NouvelEvenement): Evenement {
    const ids = this._evenements().map((e) => e.id);
    const nouveau: Evenement = {
      ...donnees,
      id: Math.max(0, ...ids) + 1,
      placesReservees: 0,
    };
    this._evenements.update((liste) => [...liste, nouveau]);
    return nouveau;
  }

  // variation positive = places réservées, variation négative = places libérées.
  modifierPlacesReservees(id: number, variation: number): void {
    this._evenements.update((liste) =>
      liste.map((e) =>
        e.id === id ? { ...e, placesReservees: e.placesReservees + variation } : e,
      ),
    );
  }
}
