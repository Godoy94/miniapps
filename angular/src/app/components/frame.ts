import { Component, input } from '@angular/core';
import { MiniApp } from '../data/miniapps';

@Component({
  selector: 'app-frame',
  templateUrl: './frame.html',
})
export class Frame {
  readonly app = input.required<MiniApp>();
}
