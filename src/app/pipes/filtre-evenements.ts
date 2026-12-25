import { Pipe, PipeTransform } from '@angular/core';

import { Categorie, Evenement } from '../modeles/evenement';

// Les quatre catégories, plus l'option « Toutes » de la liste déroulante.
export type FiltreCategorie = Categorie | 'toutes';

@Pipe({ name: 'filtreEvenements' })
export class FiltreEvenements implements PipeTransform {
  transform(evenements: Evenement[], recherche: string, categorie: FiltreCategorie): Evenement[] {
    const texte = recherche.trim().toLowerCase();

    return evenements.filter((e) => {
      const texteTrouve =
        e.titre.toLowerCase().includes(texte) || e.club.toLowerCase().includes(texte);
      const bonneCategorie = categorie === 'toutes' || e.categorie === categorie;
      return texteTrouve && bonneCategorie;
    });
  }
}
