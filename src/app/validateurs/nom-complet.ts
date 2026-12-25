import { ValidatorFn } from '@angular/forms';

// Exige au moins deux mots, par exemple un prénom et un nom.
export const nomComplet: ValidatorFn = (control) => {
  const texte = control.value.trim();
  if (texte === '') {
    return null; // Champ vide : c'est Validators.required qui affiche l'erreur.
  }
  const mots = texte.split(/\s+/);
  return mots.length >= 2 ? null : { nomComplet: true };
};
