import { Component, inject } from '@angular/core';

import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Evenements } from '../../services/evenements';

@Component({
  selector: 'app-liste',
  imports: [CarteEvenement],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {
  protected readonly service = inject(Evenements);
}
