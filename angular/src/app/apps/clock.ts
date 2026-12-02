import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { Frame } from '../components/frame';
import { findMiniApp } from '../data/miniapps';
import { readBrasiliaClock } from '../lib/clock';

@Component({
  selector: 'app-clock',
  imports: [Frame],
  templateUrl: './clock.html',
})
export class ClockPage {
  protected readonly app = findMiniApp('relogio');
  private readonly now = signal(new Date());
  protected readonly clock = computed(() => readBrasiliaClock(this.now()));
  protected readonly spoken = computed(() => {
    const clock = this.clock();
    return `${clock.hours} horas, ${clock.minutes} minutos e ${clock.seconds} segundos, horário de Brasília`;
  });

  constructor() {
    const id = window.setInterval(() => this.now.set(new Date()), 1000);
    inject(DestroyRef).onDestroy(() => window.clearInterval(id));
  }
}
