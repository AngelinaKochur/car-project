import { Component } from '@angular/core';
import { CARS } from '../../mock-data';
import { CarCardComponent } from '../../shared/components/car-card/car-card';

@Component({
  selector: 'app-car-list',
  standalone: true,
  imports: [CarCardComponent],
  templateUrl: './car-list.html',
  styleUrl: './car-list.css'
})
export class CarListComponent {
  carsList = CARS;
}