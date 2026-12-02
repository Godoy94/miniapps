import { Component, computed, effect, signal } from '@angular/core';
import { Frame } from '../components/frame';
import { findMiniApp } from '../data/miniapps';
import {
  createTask,
  loadTasks,
  pendingLabel,
  removeTask,
  saveTasks,
  toggleTask,
  type Task,
} from '../lib/tasks';

@Component({
  selector: 'app-todo',
  imports: [Frame],
  templateUrl: './todo.html',
})
export class Todo {
  protected readonly app = findMiniApp('tarefas');
  protected readonly inputId = 'nova-tarefa';
  protected readonly tasks = signal<Task[]>(loadTasks());
  protected readonly draft = signal('');
  protected readonly summary = computed(() => pendingLabel(this.tasks()));

  constructor() {
    effect(() => {
      saveTasks(this.tasks());
    });
  }

  protected onDraft(event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    this.draft.set(target.value);
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();
    const task = createTask(this.draft(), globalThis.crypto.randomUUID());
    if (!task) return;
    this.tasks.update((current) => [...current, task]);
    this.draft.set('');
  }

  protected toggle(id: string): void {
    this.tasks.update((current) => toggleTask(current, id));
  }

  protected remove(id: string): void {
    this.tasks.update((current) => removeTask(current, id));
  }
}
