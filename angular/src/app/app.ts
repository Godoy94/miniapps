import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AppLink } from './components/link';
import { miniapps } from './data/miniapps';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, AppLink],
  templateUrl: './app.html',
})
export class App {
  protected readonly miniapps = miniapps;
}
