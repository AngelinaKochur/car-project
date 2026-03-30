import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { delay, map, debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { Car } from '../../models/car';
import { CARS } from '../../mock-data';
import { FilterOptions } from '../../models/filter-options';

@Injectable({
  providedIn: 'root'
})
export class CarService {
  private allItems: Car[] = [...CARS];
  
private itemsSubject$ = new BehaviorSubject<Car[] | null>(null); 
public items$ = this.itemsSubject$.asObservable();

  private filterSubject$ = new BehaviorSubject<FilterOptions>({ query: '', status: 'All' });

  constructor() {
    this.filterSubject$.pipe(
      debounceTime(500), 
      distinctUntilChanged((prev, curr) => JSON.stringify(prev) === JSON.stringify(curr)),
      map(options => {
        return this.allItems.filter(car => {
          const matchesQuery = car.brand.toLowerCase().includes(options.query.toLowerCase()) ||
                               car.model.toLowerCase().includes(options.query.toLowerCase());
          const matchesStatus = options.status === 'All' || car.status === options.status;
          return matchesQuery && matchesStatus;
        });
      }),
      delay(1000) 
    ).subscribe(filteredResult => {
      this.itemsSubject$.next(filteredResult);
    });
  }

  updateFilter(options: FilterOptions): void {
    this.filterSubject$.next(options);
  }

  deleteItem(id: number): void {
    this.allItems = this.allItems.filter(car => car.id !== id);
    this.updateFilter(this.filterSubject$.value); 
  }
}