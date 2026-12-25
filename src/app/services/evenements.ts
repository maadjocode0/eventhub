import { computed, Service, signal } from '@angular/core';

import { EVENEMENTS_INITIAUX } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

// Données saisies par l'organisateur : le service ajoute lui-même l'id et placesReservees.
export type NouvelEvenement = Omit<Evenement, 'id' | 'placesReservees'>;

@Service()
export class Evenements {
  private readonly _evenements = signal<Evenement[]>(EVENEMENTS_INITIAUX);
  readonly evenements = this._evenements.asReadonly();

  // Ids des événements favoris.
  private readonly _favoris = signal<number[]>([]);
  readonly nombreDeFavoris = computed(() => this._favoris().length);

  trouverParId(id: number): Evenement | undefined {
    return this._evenements().find((e) => e.id === id);
  }

  placesRestantes(evenement: Evenement): number {
    return evenement.capacite - evenement.placesReservees;
  }

  // Pourcentage de places réservées, arrondi à l'entier.
  tauxRemplissage(evenement: Evenement): number {
    return Math.round((evenement.placesReservees / evenement.capacite) * 100);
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

  estFavori(id: number): boolean {
    return this._favoris().includes(id);
  }

  // Ajoute l'id s'il est absent, le retire s'il est déjà présent.
  basculerFavori(id: number): void {
    this._favoris.update((ids) =>
      ids.includes(id) ? ids.filter((favori) => favori !== id) : [...ids, id],
    );
  }
}
