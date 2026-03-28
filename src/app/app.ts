import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './core/header/header';
import { FooterComponent } from './core/footer/footer';
import { CarListComponent } from './features/car-list/car-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    FooterComponent,
    CarListComponent
  ],
  template: `
    <car-header></car-header>
    
    <main style="padding: 40px; text-align: center;">
      <h2>Вітаємо в нашому автосалоні!</h2>
      <app-car-list></app-car-list>
    </main>
    
    <car-footer></car-footer>
  `
})
export class AppComponent {}