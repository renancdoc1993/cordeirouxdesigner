import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../../components/ui/button/button';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contato', // Mudou para app-contato
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contato.html', // Mudou para contato.html
  styleUrl: './contato.scss'    // Mudou para contato.scss
})
export class ContatoPage { // Mudou o nome da classe

  email = 'renancdoc@outlook.com';
  copySuccess = false;

  formData = {
    name: '',
    email: '',
    message: ''
  };

  copyEmail() {
    navigator.clipboard.writeText(this.email).then(() => {
      this.copySuccess = true;
      setTimeout(() => {
        this.copySuccess = false;
      }, 2000);
    });
  }

  onSubmit() {
    // Lógica de envio (pode usar o Formspree no HTML)
    console.log('Enviando...', this.formData);
  }
}
