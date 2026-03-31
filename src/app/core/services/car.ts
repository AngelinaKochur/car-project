import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map, delay } from 'rxjs/operators';
import { Car } from '../../models/car';
import { CARS } from '../../mock-data';
import { FilterOptions } from '../../models/filter-options';

@Injectable({ providedIn: 'root' })
export class CarService {
  private allItems: Car[] = [...CARS];
  
  // Починаємо відразу з наявних машин
  private itemsSubject$ = new BehaviorSubject<Car[]>(this.allItems);
  public items$ = this.itemsSubject$.asObservable();

  private filterSubject$ = new BehaviorSubject<FilterOptions>({ query: '', status: 'All' });

  constructor() {
    this.filterSubject$.pipe(
      map(options => this.filterCars(this.allItems, options))
    ).subscribe(result => {
      this.itemsSubject$.next(result);
    });
  }

  private filterCars(cars: Car[], filter: FilterOptions): Car[] {
    return cars.filter(car => {
      const matchesQuery = 
        car.brand.toLowerCase().includes(filter.query.toLowerCase()) ||
        car.model.toLowerCase().includes(filter.query.toLowerCase());
      
      const matchesStatus = filter.status === 'All' || car.status === filter.status;
      
      return matchesQuery && matchesStatus;
    });
  }

  updateFilter(options: FilterOptions): void {
    this.filterSubject$.next(options);
  }

  getById(id: number | string): Observable<Car | undefined> {
    const car = this.allItems.find(c => c.id === Number(id));
    return of(car).pipe(delay(500));
  }

  deleteItem(id: number): void {
    this.allItems = this.allItems.filter(car => car.id !== id);
    this.updateFilter(this.filterSubject$.value);
  }
}