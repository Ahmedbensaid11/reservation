import { Routes } from '@angular/router';

import { ReservationForm } from './components/reservation-form/reservation-form';
import { ReservationList } from './components/reservation-list/reservation-list';
import { Home } from './components/home/home';

export const routes: Routes = [
    {path: '',component: Home},
    {path: 'list',component: ReservationList},
    {path: 'new',component: ReservationForm},
];