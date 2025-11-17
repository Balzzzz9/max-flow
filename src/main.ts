import 'zone.js'; // Angular requires Zone.js for change detection
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent)
  .then(() => console.log('[MaxFlow] Bootstrap complete'))
  .catch((err) => console.error('[MaxFlow] Bootstrap error', err));
