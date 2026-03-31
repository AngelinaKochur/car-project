import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Car } from '../../../models/car';

@Component({
  selector: 'app-car-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './car-card.html',
  styleUrl: './car-card.css'
})
export class CarCardComponent {
  @Input() car!: Car;
  @Output() action = new EventEmitter<number>();

  onBtnClick() {
    this.action.emit(this.car.id);
  }
  
}