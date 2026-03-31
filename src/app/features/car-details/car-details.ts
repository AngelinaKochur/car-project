import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { Car } from '../../models/car';
import { CarService } from '../../core/services/car';

@Component({
  selector: 'app-car-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './car-details.html'
})
export class CarDetailsComponent implements OnInit {
  @Input() id!: string; // Отримуємо ID з URL завдяки withComponentInputBinding()
  car$!: Observable<Car | undefined>;

  private carService = inject(CarService);

  ngOnInit(): void {
    // Викликаємо сервіс, передаючи отриманий ID
    this.car$ = this.carService.getById(this.id);
  }
}