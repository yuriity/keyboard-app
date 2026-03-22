import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {KeyboardService} from './keyboard.service';

@Component({
  selector: 'app-keyboard',
  templateUrl: './keyboard.component.html',
  styleUrls: ['./keyboard.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KeyboardComponent {
  private readonly _keyboardService = inject(KeyboardService);

  protected readonly keyHeight = 60;
  protected get keys() {
    return this._keyboardService.keys;
  }
}
