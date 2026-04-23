package tn.pi;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import tn.pi.models.Reservation;
import tn.pi.repos.ReservationRepository;

import java.time.LocalDate;

@SpringBootApplication
public class HottelAppBackendApplication {

	public static void main(String[] args) {
        SpringApplication.run(HottelAppBackendApplication.class, args);
        System.out.println("Hotel App Backend Application Started");
	}
    @Bean
    public CommandLineRunner start(ReservationRepository repository) {
        return args -> {
            Reservation reservation = new Reservation();
            reservation.setCheckinDate(LocalDate.now().atStartOfDay());
            reservation.setCheckoutDate(LocalDate.now().atStartOfDay());
            reservation.setGuestName("Hassen");
            reservation.setGuestEmail("hassen@gmail.com");
            reservation.setRoomNum(123);
            repository.save(reservation);
        };

    }
}


