import { Component, Input, Output, EventEmitter } from '@angular/core';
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


  @Output() carSelected = new EventEmitter<number>();

 
  onBtnClick(): void {
    this.carSelected.emit(this.car.id);
  }
}