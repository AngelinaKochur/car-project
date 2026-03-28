import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Car } from '../../../models/car';

@Component({
  selector: 'app-car-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './car-card.html',
  styleUrl: './car-card.css'
})
export class CarCardComponent {
  @Input({ required: true }) car!: Car;
}