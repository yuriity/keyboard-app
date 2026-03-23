import { Component } from '@angular/core';
import { KeyboardComponent } from './keyboard/keyboard.component';

@Component({
  selector: 'app-root',
  imports: [KeyboardComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
