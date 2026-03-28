import { Component } from '@angular/core';

@Component({
  selector: 'car-footer',
  standalone: true, // І ТУТ ТЕЖ
  template: `
    <footer style="background: #1d3557; color: #f1faee; text-align: center; padding: 15px; position: fixed; bottom: 0; width: 100%;">
      <p>&copy; 2026 Auto Drive Portal. Всі права захищені.</p>
    </footer>
  `
})
export class FooterComponent {}