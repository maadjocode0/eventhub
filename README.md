# EventHub

Application web de consultation et de réservation des événements des clubs étudiants.

Mini-projet individuel, module « Développement côté client », DSI2, ISET Radès, 2026 – 2027.
Réalisé avec Angular 22, sans serveur ni librairie d'interface.

![Liste des événements](docs/liste.png)

## Lancer le projet

Il faut Node.js (projet développé avec la version 24) et npm.

```bash
npm install
npm start
```

L'application s'ouvre ensuite sur <http://localhost:4200>.

Pour compiler la version de production :

```bash
npm run build
```

## Comptes de démonstration

| Rôle         | Identifiant        | Mot de passe  |
| ------------ | ------------------ | ------------- |
| Étudiant     | `etudiant@iset.tn` | `etudiant123` |
| Organisateur | `club@iset.tn`     | `club123`     |

L'authentification est simulée dans le navigateur : elle sert à pratiquer les guards et le partage d'état, elle ne protège pas réellement les données.

Avant une démonstration, le lien « Réinitialiser les données » du pied de page remet les 9 événements de départ.

## Exigences réalisées

| Code  | Exigence                                                        | État    |
| ----- | --------------------------------------------------------------- | ------- |
| EF-01 | En-tête, navigation, compteur, pied de page différé             | Terminé |
| EF-02 | Liste en cartes, badge de catégorie, favoris, événements passés | Terminé |
| EF-03 | Recherche, filtre, tri et trois pipes personnalisés             | Terminé |
| EF-04 | Détail d'un événement, barre de remplissage                     | Terminé |
| EF-05 | Connexion, `authGuard`, `organisateurGuard`, retour après login | Terminé |
| EF-06 | Réservation, validateurs `nomComplet` et `placesDisponibles`    | Terminé |
| EF-07 | Mes réservations et annulation                                  | Terminé |
| EF-08 | Création d'un événement, validateur `dateFuture`                | Terminé |
| EF-09 | Page 404                                                        | Terminé |
| EF-10 | Bonus                                                           | 2 bonus |

Les contraintes techniques ET-01 à ET-11 sont respectées.

## Bonus choisis

1. **Persistance dans `localStorage`** : les événements et les réservations sont conservés après un rechargement. Le code se trouve uniquement dans les services `Evenements` et `Reservations`.
2. **Interface responsive** : la mise en page s'adapte de 320 à 1920 pixels, et les boutons sont agrandis sur les écrans tactiles.

## Organisation du code

```text
src/app/
├── modeles/      interfaces Evenement, Reservation, Utilisateur
├── donnees/      jeu de données initial (9 événements)
├── services/     Evenements, Reservations, Session : état et règles métier
├── guards/       authGuard, organisateurGuard
├── validateurs/  nomComplet, placesDisponibles, dateFuture
├── pipes/        filtreEvenements, triEvenements, etatPlaces
├── composants/   en-tête, pied de page, carte, badge de catégorie
└── pages/        une page par route
```

Les pages affichent les données, les services contiennent l'état et les règles. La propriété `nomComplet` a été ajoutée au modèle `Reservation` pour conserver le nom saisi dans le formulaire.

## Difficultés rencontrées

- **Validateur dépendant de l'événement** : le nombre de places restantes dépend de l'`id` de l'URL, qui n'est pas encore connu dans le constructeur. Le validateur `placesDisponibles` est donc ajouté dans `ngOnInit`.
- **Confirmation affichée pour le mauvais événement** : Angular réutilise la page de réservation quand seul l'`id` de l'URL change. La page retient maintenant l'`id` de l'événement confirmé, et non un simple oui/non.
- **Dates dans `localStorage`** : JSON transforme les dates en texte. Elles sont recréées avec `new Date()` à la lecture.

## Limites connues

- La connexion et les favoris ne sont pas conservés après un rechargement.
- Les données restent dans un seul navigateur, car il n'y a pas de serveur.
- Les dates de départ sont calculées à la première visite, puis enregistrées. Elles n'avancent plus ensuite, sauf après une réinitialisation.
- Dans le formulaire de création, un texte composé uniquement d'espaces est accepté s'il est assez long.
- Si l'on passe directement d'un formulaire de réservation à un autre sans quitter la page, le message d'erreur garde les places restantes du premier événement. Le service refuse quand même une réservation trop grande.

## Outil d'aide

Le projet a été réalisé avec l'aide d'un assistant de code (Claude Code), comme l'autorise le cahier des charges.

## Captures d'écran

| Détail                     | Réservation                          |
| -------------------------- | ------------------------------------ |
| ![Détail](docs/detail.png) | ![Réservation](docs/reservation.png) |

| Erreurs du formulaire                    | Création                       |
| ---------------------------------------- | ------------------------------ |
| ![Erreurs](docs/reservation-erreurs.png) | ![Création](docs/creation.png) |

| Mes réservations                               | Mobile                     |
| ---------------------------------------------- | -------------------------- |
| ![Mes réservations](docs/mes-reservations.png) | ![Mobile](docs/mobile.png) |
