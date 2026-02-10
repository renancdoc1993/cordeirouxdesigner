import { Routes } from '@angular/router';
// Note o .component no final de cada linha abaixo:
import { Home} from './pages/home/home';
import { Portfolio } from './pages/portfolio/portfolio';
import { Sobre } from './pages/sobre/sobre';
import { ProjectPage } from './pages/project/project';
import { ContatoPage } from './pages/contato/contato';


export const routes: Routes = [
  { path: '', component: Home}, // Página inicial padrão
  { path: 'portfolio', component: Portfolio },
  { path: 'sobre', component: Sobre },
  { path: 'contato', component: ContatoPage },

  { path: 'project/:id', component: ProjectPage },
  { path: '**', redirectTo: '' } // Redireciona qualquer rota errada para a Home
];
