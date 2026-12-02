<script setup lang="ts">
import { RouterLink } from 'vue-router'
import MiniAppIcon from '@/components/MiniAppIcon.vue'
import { miniapps } from '@/data/miniapps'
</script>

<template>
  <div class="flex flex-col gap-10">
    <header class="max-w-2xl">
      <p class="text-sm font-semibold tracking-[0.16em] text-accent uppercase">Portfólio</p>
      <h1 class="mt-3 font-serif text-4xl tracking-tight text-balance sm:text-6xl">
        Cinco mini-apps, uma só interface
      </h1>
      <p class="mt-4 text-lg text-pretty text-muted sm:text-xl">
        Contador, relógio, calculadora, troca de cor e lista de tarefas. Cada um começou como um
        projeto pequeno em HTML e JavaScript e agora abre por aqui, em Vue.
      </p>
    </header>
    <ul class="grid gap-4 sm:grid-cols-2">
      <li v-for="app in miniapps" :key="app.id">
        <RouterLink
          :to="app.path"
          class="group flex h-full flex-col gap-4 rounded-3xl border border-line bg-card p-5 shadow-[0_1px_0_rgba(28,25,21,0.04)] transition-colors hover:border-accent/40"
        >
          <span class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
            <MiniAppIcon :id="app.id" />
          </span>
          <span class="flex flex-col gap-1">
            <span class="font-serif text-2xl tracking-tight text-ink group-hover:text-accent">
              {{ app.title }}
            </span>
            <span class="text-muted">{{ app.summary }}</span>
          </span>
          <span class="mt-auto text-sm font-semibold text-accent">Abrir</span>
        </RouterLink>
      </li>
    </ul>
  </div>
</template>
