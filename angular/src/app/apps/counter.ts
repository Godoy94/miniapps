import { Component, computed, signal } from '@angular/core';
import { Frame } from '../components/frame';
import { findMiniApp } from '../data/miniapps';

type Sign = 'positive' | 'negative' | 'zero';

function signOf(count: number): Sign {
  if (count > 0) return 'positive';
  if (count < 0) return 'negative';
  return 'zero';
}

@Component({
  selector: 'app-counter',
  imports: [Frame],
  templateUrl: './counter.html',
})
export class Counter {
  protected readonly app = findMiniApp('contador');
  protected readonly count = signal(0);
  protected readonly sign = computed(() => signOf(this.count()));
  private readonly signClass: Record<Sign, string> = {
    positive: 'text-accent',
    negative: 'text-danger',
    zero: 'text-ink',
  };

  protected numberClass(): string {
    return `mt-2 font-serif text-7xl tabular-nums sm:text-8xl ${this.signClass[this.sign()]}`;
  }

  protected decrease(): void {
    this.count.update((value) => value - 1);
  }

  protected reset(): void {
    this.count.set(0);
  }

  protected increase(): void {
    this.count.update((value) => value + 1);
  }
}
