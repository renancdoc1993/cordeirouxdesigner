import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../../components/ui/button/button';
import { PROJECTS, Project } from '../../data/projects.data';

@Component({
  selector: 'app-project',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent],
  templateUrl: './project.html',
  styleUrl: './project.scss'
})
export class ProjectPage implements OnInit {
  project: Project | undefined;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    // 1. Pega o ID da URL
    const id = Number(this.route.snapshot.paramMap.get('id'));

    // 2. Busca o projeto
    this.project = PROJECTS.find(p => p.id === id);

    // 3. Joga a tela para o topo
    window.scrollTo(0, 0);
  }
}
