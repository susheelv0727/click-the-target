import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="game-container">
      <h2>Click the Target Game!</h2>
      <p>Score: {{score}}</p>
      <p>Time Left: {{timeLeft}}s</p>

      <div class="target"
           [ngStyle]="{'top.%': targetY, 'left.%': targetX}"
           (click)="hitTarget()">
      </div>

      <button *ngIf="gameOver" (click)="startGame()">Restart Game</button>
    </div>
  `,
  styles: [
    `
    .game-container {
      position: relative;
      width: 600px;
      height: 400px;
      border: 2px solid #333;
      margin: 20px auto;
      overflow: hidden;
      background-color: #b2ebf2;
      text-align: center;
      padding-top: 20px;
      border-radius: 10px;
    }

    .target {
      position: absolute;
      width: 50px;
      height: 50px;
      background-color: red;
      border-radius: 50%;
      cursor: pointer;
      transition: top 0.3s, left 0.3s;
    }

    button {
      margin-top: 20px;
      padding: 10px 20px;
      font-size: 1rem;
      background-color: #00796b;
      color: white;
      border: none;
      border-radius: 5px;
      cursor: pointer;
    }

    button:hover { background-color: #004d40; }
  `,
  ],
})
export class GameComponent {
  score = 0;
  timeLeft = 30;
  targetX = 50;
  targetY = 50;
  gameInterval: any;
  countdownInterval: any;
  gameOver = false;

  constructor() {
    this.startGame();
  }

  startGame() {
    this.score = 0;
    this.timeLeft = 30;
    this.gameOver = false;

    clearInterval(this.countdownInterval);
    clearInterval(this.gameInterval);

    this.countdownInterval = setInterval(() => {
      this.timeLeft--;
      if (this.timeLeft <= 0) this.endGame();
    }, 1000);

    this.moveTarget();
    this.gameInterval = setInterval(() => this.moveTarget(), 1000);
  }

  moveTarget() {
    this.targetX = Math.floor(Math.random() * 90);
    this.targetY = Math.floor(Math.random() * 90);
  }

  hitTarget() {
    if (!this.gameOver) {
      this.score++;
      this.moveTarget();
    }
  }

  endGame() {
    clearInterval(this.countdownInterval);
    clearInterval(this.gameInterval);
    this.gameOver = true;
  }
}
