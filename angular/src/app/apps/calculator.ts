import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { Frame } from '../components/frame';
import { findMiniApp } from '../data/miniapps';
import {
  backspace,
  clearCalculator,
  expressionLabel,
  formatDisplay,
  initialCalculatorState,
  inputDecimal,
  inputDigit,
  inputEquals,
  inputOperator,
  type CalculatorState,
  type Operator,
} from '../lib/calculator';

const KEY_TO_OPERATOR: Record<string, Operator> = {
  '+': '+',
  '-': '−',
  '−': '−',
  '*': '×',
  '×': '×',
  x: '×',
  X: '×',
  '/': '÷',
  '÷': '÷',
};

function applyKey(state: CalculatorState, key: string): CalculatorState | null {
  if (/^\d$/.test(key)) return inputDigit(state, key);
  if (key === '.' || key === ',') return inputDecimal(state);
  const operator = KEY_TO_OPERATOR[key];
  if (operator) return inputOperator(state, operator);
  if (key === 'Enter' || key === '=') return inputEquals(state);
  if (key === 'Backspace') return backspace(state);
  if (key === 'Escape') return clearCalculator();
  return null;
}

@Component({
  selector: 'app-calculator',
  imports: [Frame],
  templateUrl: './calculator.html',
})
export class Calculator {
  protected readonly app = findMiniApp('calculadora');
  protected readonly state = signal<CalculatorState>(initialCalculatorState);
  protected readonly expression = computed(() => expressionLabel(this.state()));
  protected readonly shown = computed(() => this.state().error ?? formatDisplay(this.state().display));

  constructor() {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (target instanceof HTMLElement && target.closest('input, textarea, a')) return;
      if (
        (event.key === 'Enter' || event.key === ' ') &&
        target instanceof HTMLElement &&
        target.closest('button')
      ) {
        return;
      }
      const next = applyKey(this.state(), event.key);
      if (!next || next === this.state()) return;
      event.preventDefault();
      this.state.set(next);
    };

    window.addEventListener('keydown', onKeyDown);
    inject(DestroyRef).onDestroy(() => window.removeEventListener('keydown', onKeyDown));
  }

  protected digit(value: string): void {
    this.state.update((current) => inputDigit(current, value));
  }

  protected decimal(): void {
    this.state.update(inputDecimal);
  }

  protected operator(value: Operator): void {
    this.state.update((current) => inputOperator(current, value));
  }

  protected equals(): void {
    this.state.update(inputEquals);
  }

  protected clear(): void {
    this.state.set(clearCalculator());
  }

  protected erase(): void {
    this.state.update(backspace);
  }
}
