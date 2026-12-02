import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import CalculatorApp from '@/apps/CalculatorApp.vue'
import ClockApp from '@/apps/ClockApp.vue'
import ColorApp from '@/apps/ColorApp.vue'
import CounterApp from '@/apps/CounterApp.vue'
import TodoApp from '@/apps/TodoApp.vue'
import HomePage from '@/pages/HomePage.vue'
import NotFoundPage from '@/pages/NotFoundPage.vue'

export const routes: RouteRecordRaw[] = [
  { path: '/', component: HomePage },
  { path: '/contador', component: CounterApp },
  { path: '/relogio', component: ClockApp },
  { path: '/calculadora', component: CalculatorApp },
  { path: '/trocar-cor', component: ColorApp },
  { path: '/tarefas', component: TodoApp },
  { path: '/:pathMatch(.*)*', component: NotFoundPage },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
