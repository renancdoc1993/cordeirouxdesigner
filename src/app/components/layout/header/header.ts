import { Component } from '@angular/core';
import { ButtonComponent } from '../../ui/button/button';
// 1. Adicione RouterLinkActive na linha abaixo
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  // 2. Adicione RouterLinkActive aqui também para o HTML poder usar
  imports: [RouterLink, RouterLinkActive,],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class HeaderComponent {
  isMenuOpen = false; // Controla se o menu mobile está visível

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }
}
