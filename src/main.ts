import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { makeServer } from './app/mirage/server';

makeServer();

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
