import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { FiltreCategorie, FiltreEvenements } from '../../pipes/filtre-evenements';
import { CritereTri, TriEvenements } from '../../pipes/tri-evenements';
import { Evenements } from '../../services/evenements';

@Component({
  selector: 'app-liste',
  imports: [CarteEvenement, FiltreEvenements, FormsModule, TriEvenements],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {
  protected readonly service = inject(Evenements);

  // Choix de l'utilisateur dans la barre de recherche, reliés par [(ngModel)].
  protected readonly recherche = signal('');
  protected readonly categorie = signal<FiltreCategorie>('toutes');
  protected readonly tri = signal<CritereTri>('date-croissante');
}
