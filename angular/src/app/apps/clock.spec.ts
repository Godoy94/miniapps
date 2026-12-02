import { ComponentFixture, TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { ClockPage } from './clock';

describe('Relógio', () => {
  let fixture: ComponentFixture<ClockPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ClockPage] }).compileComponents();
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-06-15T18:30:45Z'));
    fixture = TestBed.createComponent(ClockPage);
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
    vi.useRealTimers();
  });

  it('mostra o horário de Brasília em três casas', () => {
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('h2')?.textContent?.trim()).toBe('Horário de Brasília');
    const clock = root.querySelector('[role="timer"]');
    expect(clock?.getAttribute('datetime')).toBe('2026-06-15T15:30:45');
    expect(clock?.textContent).toContain('15');
    expect(clock?.textContent).toContain('30');
    expect(clock?.textContent).toContain('45');
    expect(root.textContent).toMatch(/15 de junho de 2026/);
  });

  it('avança o segundo quando o intervalo dispara', () => {
    vi.advanceTimersByTime(1000);
    fixture.detectChanges();
    const clock = (fixture.nativeElement as HTMLElement).querySelector('[role="timer"]');
    expect(clock?.getAttribute('datetime')).toBe('2026-06-15T15:30:46');
    expect(clock?.textContent).toContain('46');
  });
});
