import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { Car } from '../../models/car';
import { CarService } from '../../core/services/car';
import { CarCardComponent } from '../../shared/components/car-card/car-card';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-car-list',
  standalone: true,
  imports: [CommonModule, CarCardComponent, FormsModule],
  templateUrl: './car-list.html',
  styleUrl: './car-list.css'
})
export class CarListComponent implements OnInit {
  // Використовуємо AsyncPipe (Етап 3)
  cars$: Observable<Car[] | null> | undefined;
  
  searchQuery: string = '';
  selectedStatus: string = 'All';
  statusOptions: string[] = ['All', 'Available', 'Sold', 'Reserved'];

  private carService = inject(CarService);

  ngOnInit(): void {
    this.cars$ = this.carService.items$; // Підписуємось на потік із сервісу
  }

  filterItems(): void {
    this.carService.updateFilter({
      query: this.searchQuery,
      status: this.selectedStatus
    });
  }

  handleCardAction(id: number): void {
    if (confirm('Видалити цей автомобіль?')) {
      this.carService.deleteItem(id);
    }
  }

  resetFilters(inputElement: HTMLInputElement): void {
    this.searchQuery = '';
    this.selectedStatus = 'All';
    this.filterItems();
    inputElement.focus();
  }
}