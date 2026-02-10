import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../../components/ui/card/card';
import { ButtonComponent } from '../../components/ui/button/button';

// 1. IMPORTANTE: Importando os dados do arquivo separado
import { PROJECTS, Project } from '../../data/projects.data';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule, CardComponent, ButtonComponent],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss'
})
export class Portfolio {
  activeFilter: string = 'all';

  // 2. Agora a lista vem do arquivo externo (que tem os IDs e as imagens certas)
  allProjects: Project[] = PROJECTS;

  get visibleProjects() {
    if (this.activeFilter === 'all') {
      return this.allProjects;
    }
    return this.allProjects.filter(project => project.category === this.activeFilter);
  }

  setFilter(filter: string) {
    this.activeFilter = filter;
  }
}
