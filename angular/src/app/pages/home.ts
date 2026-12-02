import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../components/icon';
import { miniapps } from '../data/miniapps';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Icon],
  templateUrl: './home.html',
})
export class Home {
  protected readonly miniapps = miniapps;
}
