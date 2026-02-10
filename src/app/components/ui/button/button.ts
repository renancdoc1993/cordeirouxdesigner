import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common'; // Para usar ngClass

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './button.html',
  styleUrl: './button.scss'
})
export class ButtonComponent {
  @Input() route: string = '';        // Link para onde vai (ex: '/contato')
  @Input() label: string = 'Clique';  // Texto do botão
  @Input() variant: 'primary' | 'outline' = 'primary'; // Estilo
}
