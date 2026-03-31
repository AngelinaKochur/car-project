import { Component, OnInit } from '@angular/core'; 
import { RouterOutlet } from '@angular/router';
// Шляхи згідно з твоєю структурою:
import { HeaderComponent } from './core/header/header';
import { FooterComponent } from './core/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit { 
  title = 'car-project';

  ngOnInit() {

    setTimeout(() => {
      const loader = document.getElementById('global-loader');
      if (loader) {
        loader.style.opacity = '0'; 
        setTimeout(() => loader.remove(), 500); 
      }
    }, 1000); 
  }
}