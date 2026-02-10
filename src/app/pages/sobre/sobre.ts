import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../../components/ui/button/button';

@Component({
  selector: 'app-sobre',
  standalone: true,
  imports: [CommonModule,],
  templateUrl: './sobre.html',
  styleUrl: './sobre.scss'
})
export class Sobre {

  // Habilidades de Design
  designSkills = [
    'Product Strategy',
    'Figma Expert',
    'Design Systems',
    'UX Research',
    'Prototipagem Alta Fidelidade',
    'Testes de Usabilidade'
  ];

  // Habilidades de Desenvolvimento
  devSkills = [
    'Angular 15+',
    'React.js',
    'HTML5 & CSS3',
    'Design Responsivo',
    'UI Development'
  ];

  // JORNADA
  careerTimeline = [
    {
      year: 'Jun 2021 - Presente',
      title: 'Product Designer Pleno',
      company: 'ACT Digital (Sicoob / Supergasbras)',
      description: 'Atuação direta no Banco Sicoob em produtos financeiros de alta complexidade. Responsável também pelo redesign completo do portal da Supergasbras. Atuo integrando UX e implementação Front-end.'
    },
    {
      year: 'Fev 2023 - Nov 2024',
      title: 'Product Designer Pleno',
      company: 'Fazgame',
      description: 'Responsável pela migração do site institucional (v1.0 para v2.0) e pelo redesign do editor de jogos, modernizando a interface e elevando o padrão estético.'
    },
    {
      year: 'Out 2019 - Jun 2021',
      title: 'UX/UI Designer',
      company: 'Radix Engenharia',
      description: 'Desenvolvimento de soluções de UX/UI para diversos clientes e implementação de melhorias visuais utilizando HTML e CSS com precisão.'
    },
    {
      year: '2018 - 2022',
      title: 'Formação Acadêmica',
      company: 'Instituto Infnet',
      description: 'Graduação com foco em Design Digital e interfaces interativas.'
    }
  ];

  // PROCESSO
  workProcess = [
    {
      icon: '🔍',
      title: 'Descobrir',
      text: 'Imersão no problema e estratégia de produto. Entender o negócio e o usuário.'
    },
    {
      icon: '✏️',
      title: 'Definir & Desenhar',
      text: 'Wireframes, Design Systems no Figma e protótipos de alta fidelidade.'
    },
    {
      icon: '💻',
      title: 'Codar',
      text: 'Tradução do design para Angular/React garantindo pixel-perfect e responsividade.'
    },
    {
      icon: '🚀',
      title: 'Entregar',
      text: 'Validação técnica, testes de usabilidade e entrega de valor escalável.'
    }
  ];

  // 👇 ADICIONE AQUI AS NOVAS PARTES 👇

  // IDIOMAS (Novo)
  languages = [
    { name: 'Português', level: 'Nativo' },
    { name: 'Inglês', level: 'Intermediário' },
    { name: 'Espanhol', level: 'Intermediário' }
  ];

  // FUNÇÃO DE DOWNLOAD (Novo)
  downloadCV() {
    const link = document.createElement('a');
    // Certifique-se de que o arquivo PDF está na pasta src/assets com este nome exato:
    link.href = 'assets/curriculum-2026.pdf';
    link.download = 'Renan_Cordeiro_CV.pdf';
    link.click();
  }

} // <--- Fechamento da classe
