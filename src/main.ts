import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';

// Enable production mode manually if you want
// enableProdMode();

bootstrapApplication(AppComponent).catch((err) => console.error(err));
