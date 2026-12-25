import { Pipe, PipeTransform } from '@angular/core';

import { Evenement } from '../modeles/evenement';

export type CritereTri = 'date-croissante' | 'date-decroissante' | 'places';

@Pipe({ name: 'triEvenements' })
export class TriEvenements implements PipeTransform {
  transform(evenements: Evenement[], critere: CritereTri): Evenement[] {
    // sort() modifie le tableau : on trie donc une copie, jamais l'original.
    const copie = [...evenements];

    switch (critere) {
      case 'date-croissante':
        return copie.sort((a, b) => a.date.getTime() - b.date.getTime());
      case 'date-decroissante':
        return copie.sort((a, b) => b.date.getTime() - a.date.getTime());
      case 'places':
        // Les événements avec le plus de places restantes d'abord.
        return copie.sort(
          (a, b) => b.capacite - b.placesReservees - (a.capacite - a.placesReservees),
        );
    }
  }
}
