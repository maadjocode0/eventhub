import { Component, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { Session } from '../../services/session';

@Component({
  selector: 'app-connexion',
  imports: [ReactiveFormsModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css',
})
export class Connexion {
  private readonly session = inject(Session);
  private readonly router = inject(Router);

  // Rempli par le Router avec le paramètre d'URL ?retour=...
  readonly retour = input<string>();

  protected readonly identifiantsIncorrects = signal(false);

  protected readonly formulaire = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    motDePasse: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  protected seConnecter(): void {
    this.identifiantsIncorrects.set(false);

    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const { email, motDePasse } = this.formulaire.getRawValue();
    if (this.session.connecter(email, motDePasse)) {
      this.router.navigateByUrl(this.retour() ?? '/evenements');
    } else {
      this.identifiantsIncorrects.set(true);
    }
  }
}
