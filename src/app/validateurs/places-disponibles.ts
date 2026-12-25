import { ValidatorFn } from '@angular/forms';

// Fonction qui fabrique un validateur : elle reçoit le nombre de places restantes
// et renvoie un ValidatorFn qui s'en souvient.
export function placesDisponibles(placesRestantes: number): ValidatorFn {
  return (control) =>
    control.value > placesRestantes ? { placesDisponibles: { placesRestantes } } : null;
}
