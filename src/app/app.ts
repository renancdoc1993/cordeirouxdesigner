import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// Importando seus componentes renomeados
import { HeaderComponent } from './components/layout/header/header';
import { Footer } from './components/layout/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent,Footer,],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {
  title = 'portfolio-angular';
}
