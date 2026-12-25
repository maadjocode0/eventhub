export interface Reservation {
  id: number;
  evenementId: number; // id de l'événement réservé
  email: string; // e-mail de l'utilisateur connecté
  nbPlaces: number; // 1 à 4
  telephone: string;
  dateReservation: Date;
}
