import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Counter } from './counter';
import { press } from '../testing/dom';

describe('Contador', () => {
  let fixture: ComponentFixture<Counter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Counter] }).compileComponents();
    fixture = TestBed.createComponent(Counter);
    await fixture.whenStable();
  });

  it('aumenta, diminui e zera, com a cor do sinal', async () => {
    const root = fixture.nativeElement as HTMLElement;
    const value = root.querySelector('[data-testid="contador"]');
    expect(value?.textContent?.trim()).toBe('0');
    expect(value?.getAttribute('data-sign')).toBe('zero');

    press(root, 'Aumentar');
    await fixture.whenStable();
    expect(value?.textContent?.trim()).toBe('1');
    expect(value?.getAttribute('data-sign')).toBe('positive');

    press(root, 'Diminuir');
    press(root, 'Diminuir');
    await fixture.whenStable();
    expect(value?.textContent?.trim()).toBe('-1');
    expect(value?.getAttribute('data-sign')).toBe('negative');

    press(root, 'Zerar');
    await fixture.whenStable();
    expect(value?.textContent?.trim()).toBe('0');
    expect(value?.getAttribute('data-sign')).toBe('zero');
  });
});
