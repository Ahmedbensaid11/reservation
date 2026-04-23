import { Injectable } from '@angular/core';
import { Reservation } from '../models/reservation';
@Injectable({
  providedIn: 'root',
})
export class ReservationService {
  private reservations: Reservation[] = [];
  constructor() {
    let savedReservations = localStorage.getItem('reservations');
    if (savedReservations) {
      this.reservations = JSON.parse(savedReservations);
    }else {
      this.reservations = [];
    }

  }
  getAllReservations(): Reservation[] {
    return this.reservations;
  }
  getReservationById(id: string): Reservation | undefined {
    return this.reservations.find((res) => res.id === id);
  }
  addReservation(reservation: Reservation): void {
    this.reservations.push(reservation);
    localStorage.setItem('reservations', JSON.stringify(this.reservations));

  }
  getReservations(): Reservation[] {
    return this.reservations;
  }
 deleteReservation(id: string): void {
  const index = this.reservations.findIndex((res) => res.id === id);
  this.reservations.splice(index, 1);
  localStorage.setItem('reservations', JSON.stringify(this.reservations)); // ✅ persist
  }

  updateReservation(updatedReservation: Reservation): void {
    const index = this.reservations.findIndex((res) => res.id === updatedReservation.id);
    this.reservations[index] = updatedReservation;
    localStorage.setItem('reservations', JSON.stringify(this.reservations)); // ✅ persist
  }
}