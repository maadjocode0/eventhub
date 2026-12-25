import { Evenement } from '../modeles/evenement';

// Renvoie la date d'aujourd'hui décalée de quelques jours (nombre négatif = passé).
// Ainsi, les événements « à venir » le restent, quel que soit le jour de la démonstration.
function dansJours(jours: number, heures: number, minutes = 0): Date {
  const date = new Date();
  date.setDate(date.getDate() + jours);
  date.setHours(heures, minutes, 0, 0);
  return date;
}

export const EVENEMENTS_INITIAUX: Evenement[] = [
  {
    id: 1,
    titre: 'Initiation à Arduino',
    description:
      "Découvrez les bases de l'électronique en montant votre premier circuit : une LED, un capteur et un petit programme. Le matériel est fourni par le club.",
    categorie: 'atelier',
    club: 'Club Robotique',
    date: dansJours(6, 14),
    lieu: 'Laboratoire 3, ISET Radès',
    capacite: 20,
    placesReservees: 8,
    gratuit: true,
  },
  {
    // Cas imposé : événement complet (placesReservees === capacite).
    id: 2,
    titre: 'Créer son premier site web',
    description:
      'Un après-midi pour construire une page web complète avec HTML et CSS, puis la mettre en ligne. Aucun prérequis, apportez votre ordinateur portable.',
    categorie: 'atelier',
    club: 'Club Informatique',
    date: dansJours(9, 13, 30),
    lieu: 'Salle TP 2, ISET Radès',
    capacite: 25,
    placesReservees: 25,
    gratuit: true,
  },
  {
    // Cas imposé : une seule place restante.
    id: 3,
    titre: "Randonnée au parc d'Ichkeul",
    description:
      'Une journée de marche autour du lac Ichkeul pour observer les oiseaux migrateurs. Le transport et le déjeuner sont compris dans le prix.',
    categorie: 'sortie',
    club: 'Club Sport',
    date: dansJours(16, 7, 30),
    lieu: "Départ devant l'ISET Radès",
    capacite: 30,
    placesReservees: 29,
    gratuit: false,
  },
  {
    // Cas imposé : événement déjà passé.
    id: 4,
    titre: 'Réussir son premier pitch',
    description:
      'Des étudiants entrepreneurs racontent comment ils ont présenté leur projet devant un jury et partagent leurs conseils pour convaincre en trois minutes.',
    categorie: 'conference',
    club: 'Club Entrepreneuriat',
    date: dansJours(-12, 10),
    lieu: 'Amphithéâtre A, ISET Radès',
    capacite: 80,
    placesReservees: 64,
    gratuit: true,
  },
  {
    // Moins de 5 places restantes : message « Plus que 3 places ».
    id: 5,
    titre: 'Course de robots suiveurs de ligne',
    description:
      'Les équipes programment un robot capable de suivre un circuit le plus vite possible. Les trois meilleures équipes sont récompensées.',
    categorie: 'competition',
    club: 'Club Robotique',
    date: dansJours(20, 9),
    lieu: 'Hall principal, ISET Radès',
    capacite: 40,
    placesReservees: 37,
    gratuit: false,
  },
  {
    id: 6,
    titre: "L'intelligence artificielle au quotidien",
    description:
      "Une conférence accessible à tous pour comprendre ce que l'intelligence artificielle sait faire, ses limites et son effet sur les métiers du développement.",
    categorie: 'conference',
    club: 'Club Informatique',
    date: dansJours(13, 15),
    lieu: 'Amphithéâtre B, ISET Radès',
    capacite: 120,
    placesReservees: 46,
    gratuit: true,
  },
  {
    id: 7,
    titre: 'Tournoi de football à 5',
    description:
      "Un tournoi amical entre les départements, avec phase de poules puis élimination directe. Prévoyez une tenue de sport et une bouteille d'eau.",
    categorie: 'competition',
    club: 'Club Sport',
    date: dansJours(25, 9, 30),
    lieu: 'Terrain de sport, ISET Radès',
    capacite: 50,
    placesReservees: 18,
    gratuit: true,
  },
  {
    id: 8,
    titre: 'Balade photo à Sidi Bou Saïd',
    description:
      'Parcourez les ruelles bleues et blanches avec les membres du club pour apprendre à cadrer et à jouer avec la lumière. Un téléphone suffit.',
    categorie: 'sortie',
    club: 'Club Photo',
    date: dansJours(30, 9),
    lieu: 'Gare de Sidi Bou Saïd',
    capacite: 15,
    placesReservees: 4,
    gratuit: false,
  },
  {
    id: 9,
    titre: 'Construire son business model',
    description:
      'Transformez une idée en projet concret grâce au Business Model Canvas. Travail en petits groupes, puis présentation devant les autres participants.',
    categorie: 'atelier',
    club: 'Club Entrepreneuriat',
    date: dansJours(34, 14),
    lieu: 'Salle 12, ISET Radès',
    capacite: 24,
    placesReservees: 10,
    gratuit: true,
  },
];
