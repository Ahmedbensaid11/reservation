package tn.pi.models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Getter
@Setter
@Entity
public class Reservation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private LocalDateTime CheckinDate;
    private LocalDateTime CheckoutDate;
    private String guestName;
    private String guestEmail;
    private int roomNum;

    public LocalDateTime getCheckinDate() {
        return CheckinDate;
    }

    public void setCheckinDate(LocalDateTime checkinDate) {
        CheckinDate = checkinDate;
    }

    public LocalDateTime getCheckoutDate() {
        return CheckoutDate;
    }

    public void setCheckoutDate(LocalDateTime checkoutDate) {
        CheckoutDate = checkoutDate;
    }
}
