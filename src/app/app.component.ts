import { Component } from '@angular/core';
import { GameComponent } from './game/game.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GameComponent],
  template: `
    <h1 style="text-align:center; color:#00796b;">Welcome to Click-the-Target Game!</h1>
    <app-game></app-game>
  `,
  styles: [
    `
    h1 { margin-top: 20px; font-size: 2rem; }
  `,
  ],
})
export class AppComponent {}
