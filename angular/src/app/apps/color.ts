import { Component, signal } from '@angular/core';
import { Frame } from '../components/frame';
import { findMiniApp } from '../data/miniapps';
import { INITIAL_COLOR, pickColor } from '../lib/colors';

@Component({
  selector: 'app-color',
  imports: [Frame],
  templateUrl: './color.html',
})
export class ColorPage {
  protected readonly app = findMiniApp('cor');
  protected readonly color = signal(INITIAL_COLOR);

  protected next(): void {
    this.color.update((current) => pickColor(current.id));
  }
}
