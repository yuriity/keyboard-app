import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { KeyboardComponent } from './keyboard/keyboard.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, KeyboardComponent],
  templateUrl: './app.html',
  styles: [],
})
export class App {
  protected readonly title = signal('keyboard-app');
}
