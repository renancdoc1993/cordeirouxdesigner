import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router'; // Adicionado withInMemoryScrolling

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      // Configuração para restaurar o scroll ao topo em cada navegação
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled'
      })
    )
  ]
};
