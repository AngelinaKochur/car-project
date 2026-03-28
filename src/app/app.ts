import { Component } from '@angular/core';
import { HeaderComponent } from './core/header/header';
import { FooterComponent } from './core/footer/footer';

@Component({
  selector: 'car-root',
  standalone: true,
  imports: [HeaderComponent, FooterComponent], // Перевір, щоб тут не було лапок
  template: `
    <car-header></car-header>
    <main style="padding: 40px; text-align: center;">
      <h2>Вітаємо в нашому автосалоні!</h2>
      <p>Проєкт працює!</p>
    </main>
    <car-footer></car-footer>
  `
})
export class AppComponent {}