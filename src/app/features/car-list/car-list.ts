import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { Car } from '../../models/car';
import { CarService } from '../../core/services/car';
import { CarCardComponent } from '../../shared/components/car-card/car-card';

@Component({
  selector: 'app-car-list',
  standalone: true,imports: [CommonModule, FormsModule, CarCardComponent],
  templateUrl: './car-list.html',
  styleUrl: './car-list.css'
})
export class CarListComponent implements OnInit {
  // Знак ! каже TypeScript, що ми ініціалізуємо це в ngOnInit
  cars$!: Observable<Car[] | null>;
  
  searchQuery: string = '';
  selectedStatus: string = 'All';
  statusOptions: string[] = ['All', 'Available', 'Sold', 'Reserved'];

  private carService = inject(CarService);

  ngOnInit(): void {
    // Підписуємось на потік даних із сервісу

    this.cars$ = this.carService.items$;
  }

  // Метод для оновлення фільтрації
  filterItems(): void {
    this.carService.updateFilter({
      query: this.searchQuery,
      status: this.selectedStatus
    });
  }

  // ТОЙ САМИЙ МЕТОД, ПРО ЯКИЙ ТИ ПИТАЛА:
  resetFilters(input: HTMLInputElement): void {
    this.searchQuery = '';
    this.selectedStatus = 'All';
    this.filterItems(); // Оновлюємо список після скидання
    input.focus();      // Повертаємо фокус на поле вводу
  }

  handleCardAction(id: number): void {
    if (confirm('Видалити цей автомобіль?')) {
      this.carService.deleteItem(id);
    }
  }
}