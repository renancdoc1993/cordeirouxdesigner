import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './card.html',
  styleUrl: './card.scss'
})
export class CardComponent {
  @Input() title: string = 'Título do Projeto';
  @Input() description: string = 'Descrição do projeto...';
  @Input() image: string = 'assets/placeholder.jpg';
  @Input() tags: string[] = [];

  // AJUSTE AQUI: Agora aceita string OU array (para rotas dinâmicas)
  @Input() route: string | any[] = '/';
}
