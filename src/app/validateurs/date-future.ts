import { ValidatorFn } from '@angular/forms';

// Refuse une date passée. Le champ datetime-local donne un texte, par exemple '2027-01-15T14:00'.
export const dateFuture: ValidatorFn = (control) => {
  if (!control.value) {
    return null; // Champ vide : c'est Validators.required qui affiche l'erreur.
  }
  return new Date(control.value) > new Date() ? null : { dateFuture: true };
};
