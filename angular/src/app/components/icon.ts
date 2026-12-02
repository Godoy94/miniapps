import { Component, input } from '@angular/core';
import { MiniAppId } from '../data/miniapps';

@Component({
  selector: 'app-icon',
  templateUrl: './icon.html',
})
export class Icon {
  readonly id = input.required<MiniAppId>();
}
