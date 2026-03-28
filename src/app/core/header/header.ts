import { Component } from '@angular/core';

@Component({
  selector: 'car-header',
  standalone: true, // ОЦЕ ТРЕБА ПЕРЕВІРИТИ
  template: `
    <header style="background: #1d3557; color: white; padding: 20px; text-align: center; border-bottom: 5px solid #e63946;">
      <h1>AUTO DRIVE PORTAL</h1>
    </header>
  `
})
export class HeaderComponent {}