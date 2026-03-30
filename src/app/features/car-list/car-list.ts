import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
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
  // Масиви для даних
  allCars: Car[] = [];      // Оригінальний список (не змінюємо)
  filteredCars: Car[] = []; // Список для відображення

  // Змінні для фільтрації (Two-Way Binding)
  searchQuery: string = '';
  selectedStatus: string = 'All';
  
  // Опції для випадаючого списку (Етап 4)
  statusOptions: string[] = ['All', 'Available', 'Sold', 'Reserved'];

  private carService = inject(CarService);

  ngOnInit(): void {
    this.allCars = this.carService.getCars();
    this.filteredCars = [...this.allCars];
  }

  // Логіка фільтрації (Етап 3 та 4)
  filterItems(): void {
    const query = this.searchQuery.toLowerCase().trim();

    this.filteredCars = this.allCars.filter(car => {
      // Перевірка за назвою
      const matchesSearch = car.brand.toLowerCase().includes(query) || 
                            car.model.toLowerCase().includes(query);
      
      // Перевірка за статусом
      const matchesStatus = this.selectedStatus === 'All' || car.status === this.selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }

  // Очищення фільтрів та фокус (Етап 5)
  resetFilters(inputElement: HTMLInputElement): void {
    this.searchQuery = '';
    this.selectedStatus = 'All';
    this.filteredCars = [...this.allCars];
    
    // Повертаємо фокус в інпут через шаблонну змінну
    inputElement.focus();
  }

  handleCardAction(id: number): void {
    console.log('ID обраного авто:', id);
    alert('Ви обрали автомобіль з ID: ' + id);
  }
}