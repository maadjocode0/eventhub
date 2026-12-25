import { computed, Service, signal } from '@angular/core';

import { Utilisateur } from '../modeles/utilisateur';

interface Compte {
  motDePasse: string;
  utilisateur: Utilisateur;
}

// Authentification simulée : ces mots de passe sont visibles dans le navigateur.
// Dans une vraie application, c'est un serveur qui les vérifierait.
const COMPTES: Compte[] = [
  {
    motDePasse: 'etudiant123',
    utilisateur: { email: 'etudiant@iset.tn', nom: 'Yassine Trabelsi', role: 'etudiant' },
  },
  {
    motDePasse: 'club123',
    utilisateur: { email: 'club@iset.tn', nom: 'Sarra Mansouri', role: 'organisateur' },
  },
];

@Service()
export class Session {
  // Signal privé : seul ce service peut le modifier.
  private readonly _utilisateur = signal<Utilisateur | null>(null);

  // Version publique, en lecture seule.
  readonly utilisateur = this._utilisateur.asReadonly();
  readonly estConnecte = computed(() => this._utilisateur() !== null);
  readonly role = computed(() => this._utilisateur()?.role ?? null);

  // Renvoie true si les identifiants sont corrects, false sinon.
  connecter(email: string, motDePasse: string): boolean {
    const emailSaisi = email.trim().toLowerCase();
    const compte = COMPTES.find(
      (c) => c.utilisateur.email === emailSaisi && c.motDePasse === motDePasse,
    );
    if (!compte) {
      return false;
    }
    this._utilisateur.set(compte.utilisateur);
    return true;
  }

  deconnecter(): void {
    this._utilisateur.set(null);
  }
}
