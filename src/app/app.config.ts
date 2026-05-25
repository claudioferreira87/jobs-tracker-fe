import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { JobsRepository } from './repositories/jobs.repository';
import { JobsMockRepository } from './repositories/jobs-mock.repository';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    { provide: JobsRepository, useClass: JobsMockRepository },
    provideHttpClient()
  ]
};
