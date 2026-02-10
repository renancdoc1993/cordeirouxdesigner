import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
// Importe AppComponent (o nome da classe), vindo do arquivo './app/app'
import { AppComponent } from './app/app';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
