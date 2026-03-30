import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Car } from '../../models/car';
import { CarService } from '../../core/services/car';
import { CarCardComponent } from '../../shared/components/car-card/car-card';

@Component({
  selector: 'app-car-list',
  standalone: true,
  imports: [CommonModule, CarCardComponent],
  templateUrl: './car-list.html',
  styleUrl: './car-list.css'
})
export class CarListComponent implements OnInit {
  carsList: Car[] = [];
  private carService = inject(CarService);

  // Обов'язковий метод для ngOnInit
  ngOnInit(): void {
    this.carsList = this.carService.getCars();
  }

  // Обробка події від дочірньої картки
  handleCardAction(id: number): void {
    console.log('ID обраного авто:', id);
    alert('Ви обрали автомобіль з ID: ' + id);
  }
}