import { Routes } from '@angular/router';
import { Calculator } from './apps/calculator';
import { ClockPage } from './apps/clock';
import { ColorPage } from './apps/color';
import { Counter } from './apps/counter';
import { Todo } from './apps/todo';
import { Home } from './pages/home';
import { NotFound } from './pages/not-found';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'contador', component: Counter },
  { path: 'relogio', component: ClockPage },
  { path: 'calculadora', component: Calculator },
  { path: 'trocar-cor', component: ColorPage },
  { path: 'tarefas', component: Todo },
  { path: '**', component: NotFound },
];
