package tn.pi.repos;


import org.springframework.data.jpa.repository.JpaRepository;
import tn.pi.models.Reservation;

public interface ReservationRepository extends JpaRepository<Reservation, Long> {
}