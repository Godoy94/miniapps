import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DIVISION_BY_ZERO } from '../lib/calculator';
import { press, text, typeKeys } from '../testing/dom';
import { Calculator } from './calculator';

describe('Calculadora na tela', () => {
  let fixture: ComponentFixture<Calculator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Calculator] }).compileComponents();
    fixture = TestBed.createComponent(Calculator);
    await fixture.whenStable();
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('faz 12 + 7 pelo clique', async () => {
    const root = fixture.nativeElement as HTMLElement;
    for (const key of ['1', '2', 'Somar', '7', 'Igual']) press(root, key);
    await fixture.whenStable();
    expect(text(root, '[role="status"]')).toBe('19');
  });

  it('aceita a conta pelo teclado, vírgula e limpa com AC', async () => {
    const root = fixture.nativeElement as HTMLElement;
    typeKeys('2*5=');
    await fixture.whenStable();
    expect(text(root, '[role="status"]')).toBe('10');
    press(root, 'Vírgula');
    press(root, '5');
    await fixture.whenStable();
    expect(text(root, '[role="status"]')).toBe('0,5');
    press(root, 'Limpar');
    await fixture.whenStable();
    expect(text(root, '[role="status"]')).toBe('0');
  });

  it('avisa quando a divisão é por zero e ignora dígitos até limpar', async () => {
    const root = fixture.nativeElement as HTMLElement;
    typeKeys('8/0=');
    await fixture.whenStable();
    expect(text(root, '[role="status"]')).toBe(DIVISION_BY_ZERO);
    typeKeys('5');
    await fixture.whenStable();
    expect(text(root, '[role="status"]')).toBe(DIVISION_BY_ZERO);
    press(root, 'Limpar');
    await fixture.whenStable();
    expect(text(root, '[role="status"]')).toBe('0');
  });
});
