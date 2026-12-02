import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-link',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './link.html',
})
export class AppLink {
  readonly to = input.required<string>();
  readonly exact = input(false);
  protected readonly active =
    'inline-flex whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-semibold bg-ink text-paper';
  protected readonly idle =
    'inline-flex whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-semibold text-muted hover:bg-line/80 hover:text-ink';
}
