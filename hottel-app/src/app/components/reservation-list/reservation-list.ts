import { Component, OnInit } from '@angular/core';
import { NgFor, DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { Reservation } from '../../models/reservation';
import { ReservationService } from '../../services/reservation';

@Component({
  selector: 'app-reservation-list',
  standalone: true,
  imports: [NgFor, DatePipe],
  templateUrl: './reservation-list.html',
  styleUrls: ['./reservation-list.css'],
})
export class ReservationList implements OnInit {
  reservations: Reservation[] = [];

  constructor(
    private reservationService: ReservationService,
    private router: Router 
  ) {}

  ngOnInit(): void {
    this.reservations = this.reservationService.getAllReservations();
  }

 
  editReservation(id: string): void {
    this.router.navigate(['/edit', id]);
  }

  deleteReservation(id: string): void {
    this.reservationService.deleteReservation(id);
    this.reservations = this.reservationService.getAllReservations(); // refresh list
  }
}