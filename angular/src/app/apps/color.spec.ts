import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PALETTE } from '../lib/colors';
import { press } from '../testing/dom';
import { ColorPage } from './color';

describe('Trocar cor', () => {
  let fixture: ComponentFixture<ColorPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ColorPage] }).compileComponents();
    fixture = TestBed.createComponent(ColorPage);
    await fixture.whenStable();
  });

  it('começa no branco e troca para outra cor da paleta', async () => {
    const root = fixture.nativeElement as HTMLElement;
    const name = root.querySelector('[data-testid="color-name"]');
    expect(name?.textContent?.trim()).toBe('Branco');
    press(root, 'Trocar cor');
    await fixture.whenStable();
    const next = name?.textContent?.trim() ?? '';
    expect(PALETTE.map((color) => color.name)).toContain(next);
    expect(next).not.toBe('Branco');
    expect(root.querySelector('[aria-label="Painel de cor"]')?.getAttribute('data-color')).not.toBe(
      'white',
    );
  });
});
