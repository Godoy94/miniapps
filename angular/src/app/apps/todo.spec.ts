import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TASKS_STORAGE_KEY } from '../lib/tasks';
import { press } from '../testing/dom';
import { Todo } from './todo';

describe('Lista de tarefas', () => {
  let fixture: ComponentFixture<Todo>;

  beforeEach(() => {
    localStorage.clear();
  });

  async function renderTodo(): Promise<HTMLElement> {
    await TestBed.configureTestingModule({ imports: [Todo] }).compileComponents();
    fixture = TestBed.createComponent(Todo);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  function field(root: ParentNode): HTMLInputElement {
    const input = root.querySelector('input[placeholder="Digite a tarefa"]');
    if (!(input instanceof HTMLInputElement)) throw new Error('Campo da tarefa não encontrado');
    return input;
  }

  async function fill(root: HTMLElement, value: string): Promise<void> {
    const input = field(root);
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    await fixture.whenStable();
  }

  it('adiciona, conclui, remove e ignora vazio', async () => {
    const root = await renderTodo();
    expect(root.textContent).toContain('Nenhuma tarefa por enquanto.');
    press(root, 'Adicionar tarefa');
    await fixture.whenStable();
    expect(root.textContent).toContain('Nenhuma tarefa por enquanto.');

    await fill(root, '   ');
    press(root, 'Adicionar tarefa');
    await fixture.whenStable();
    expect(root.textContent).toContain('Nenhuma tarefa por enquanto.');

    await fill(root, 'Estudar Angular');
    press(root, 'Adicionar tarefa');
    await fixture.whenStable();
    expect(root.textContent).toContain('Estudar Angular');
    expect(root.textContent).toContain('1 tarefa pendente');

    const checkbox = root.querySelector('input[type="checkbox"]');
    if (!(checkbox instanceof HTMLInputElement)) throw new Error('Checkbox não encontrado');
    checkbox.click();
    await fixture.whenStable();
    expect(checkbox.checked).toBe(true);
    expect(root.textContent).toContain('1 concluída');

    press(root, 'Remover Estudar Angular');
    await fixture.whenStable();
    expect(root.textContent).not.toContain('Estudar Angular');
    expect(root.textContent).toContain('Nenhuma tarefa por enquanto.');
  });

  it('recupera a lista salva neste navegador', async () => {
    localStorage.setItem(
      TASKS_STORAGE_KEY,
      JSON.stringify([{ id: 'salva', text: 'Ler o README', done: false }]),
    );
    const root = await renderTodo();
    expect(root.textContent).toContain('Ler o README');
  });

  it('descarta um localStorage corrompido', async () => {
    localStorage.setItem(TASKS_STORAGE_KEY, '{');
    const root = await renderTodo();
    expect(root.textContent).toContain('Nenhuma tarefa por enquanto.');
  });
});
