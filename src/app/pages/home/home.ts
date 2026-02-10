import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../../components/ui/button/button';
import { CardComponent } from '../../components/ui/card/card';
import { PROJECTS } from '../../data/projects.data'; // <--- IMPORTANTE: Importando os dados reais

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ButtonComponent, CardComponent],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {

  // LISTA DINÂMICA:
  // 1. Pega a lista oficial (PROJECTS)
  // 2. Filtra só quem tem featured = true
  // 3. Adiciona a propriedade 'route' para o Card saber onde clicar
  featuredProjects = PROJECTS
    .filter(project => project.featured === true)
    .map(project => ({
      ...project,
      route: `/project/${project.id}` // Redireciona para a página de detalhes do projeto
    }));

  // Lista de competencias
  stack = [
    { area: 'Design & UX', tools: ['Figma', 'Adobe XD', 'Prototyping', 'User Research', 'Wireframing'] },
    { area: 'Development', tools: ['Angular', 'React', 'TypeScript', 'SCSS/SASS', 'Git/GitHub'] }
  ];
}
