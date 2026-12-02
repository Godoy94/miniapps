import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { miniapps } from './data/miniapps';

describe('navegação', () => {
  let fixture: ComponentFixture<App>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
    fixture = TestBed.createComponent(App);
  });

  async function open(path: string): Promise<HTMLElement> {
    await TestBed.inject(Router).navigateByUrl(path);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('lista os cinco mini-apps na página inicial', async () => {
    const root = await open('/');
    expect(root.querySelector('h1')?.textContent).toContain('Cinco mini-apps');
    for (const app of miniapps) {
      const links = [...root.querySelectorAll('a')];
      expect(
        links.some(
          (link) => link.getAttribute('href') === app.path && link.textContent?.includes(app.title),
        ),
      ).toBe(true);
    }
  });

  it.each(miniapps)('abre $title', async (app) => {
    const root = await open(app.path);
    expect(root.querySelector('h1')?.textContent?.trim()).toBe(app.title);
    expect(root.textContent).toContain(app.description);
  });

  it('mostra a página 404 e volta ao início', async () => {
    const root = await open('/nao-existe');
    expect(root.querySelector('h1')?.textContent?.trim()).toBe('Página não encontrada');
    const back = [...root.querySelectorAll('a')].find(
      (link) => link.textContent?.trim() === 'Voltar ao início',
    );
    back?.click();
    await fixture.whenStable();
    expect(root.querySelector('h1')?.textContent).toContain('Cinco mini-apps');
  });
});
