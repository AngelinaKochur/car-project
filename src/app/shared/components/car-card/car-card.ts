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
  @Input() car!: Car;
  
  @Output() carSelected = new EventEmitter<number>();

  
  onBtnClick() {
    alert(`Ви додали ${this.car.brand} до кошика!`);
  }


  onDeleteClick() {
    this.carSelected.emit(this.car.id);
  }
}