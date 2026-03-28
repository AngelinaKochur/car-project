import { Injectable } from '@angular/core';
import { Car } from '../../models/car';
import { CARS } from '../../mock-data';

@Injectable({
  providedIn: 'root'
})
export class CarService {
  getCars(): Car[] {
    return CARS;
  }
}