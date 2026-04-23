import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {NgIf} from "@angular/common";
import { ReservationService } from '../../services/reservation';
import { Reservation } from '../../models/reservation';
@Component({
  selector: 'app-reservation-form',
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './reservation-form.html',
  styleUrl: './reservation-form.css',
})
export class ReservationForm implements OnInit {
  reservationForm: FormGroup = new FormGroup({

  });
  constructor(private fb:FormBuilder, private reservationService: ReservationService) {}

  ngOnInit() {
    // Initialization logic can go here
    this.reservationForm = this.fb.group({
      guestName: ['', [Validators.required]],
      guestEmail: ['', [Validators.required, Validators.email]],
      checkInDate: ['', [Validators.required]],
      checkOutDate: ['', [Validators.required]],
      roomNumber: ['', [Validators.required]],
    });

  }
  onSave() {
    if (this.reservationForm.valid) {
      const reservationData: Reservation = this.reservationForm.value;
      console.log('Valid Form!!!!!!!!!!!!');
      // Here you would typically send the data to a backend service
      this.reservationService.addReservation(reservationData);
      console.log('Reservations:', this.reservationService.getAllReservations());
    } else {
      console.log('Form is invalid');
    }
  }
}