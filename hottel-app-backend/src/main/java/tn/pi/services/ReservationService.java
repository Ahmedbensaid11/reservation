package tn.pi.services;

import tn.pi.models.Reservation;

import java.util.List;

public interface ReservationService {
    List<Reservation> getAllReservations();
    Reservation getOneReservation(Long id);
    Reservation saveReservation(Reservation reservation);
    void deleteReservation(Long id);

}
