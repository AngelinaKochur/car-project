import { Routes } from '@angular/router';
import { CarListComponent } from './features/car-list/car-list';
import { CarDetailsComponent } from './features/car-details/car-details';
import { NotFoundComponent } from './core/pages/not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'cars', pathMatch: 'full' },
  { path: 'cars', component: CarListComponent },
  { path: 'car/:id', component: CarDetailsComponent },
  { path: '**', component: NotFoundComponent }
];