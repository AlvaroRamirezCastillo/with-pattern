import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideLogger, withLoggerLevel } from './with-pattern/logger';
import { RemoteConfigLoggerLevelService } from './remote-config-logger-level.service';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideLogger([
      withLoggerLevel(RemoteConfigLoggerLevelService)
    ]),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
  ]
};
