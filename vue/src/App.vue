<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppLink from '@/components/AppLink.vue'
import { miniapps } from '@/data/miniapps'
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <a
      href="#conteudo"
      class="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
    >
      Pular para o conteúdo
    </a>
    <header class="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <div class="mx-auto flex w-full max-w-5xl flex-col gap-3 px-4 py-3 sm:px-6">
        <div class="flex items-center justify-between gap-4">
          <RouterLink to="/" class="group inline-flex items-baseline gap-2 rounded-md">
            <span class="font-serif text-2xl tracking-tight text-ink">Miniapps</span>
            <span class="text-sm text-muted group-hover:text-ink">Gustavo Godoy</span>
          </RouterLink>
        </div>
        <nav aria-label="Mini-apps">
          <ul class="flex flex-wrap gap-1.5">
            <li class="shrink-0">
              <AppLink to="/" exact>Início</AppLink>
            </li>
            <li v-for="app in miniapps" :key="app.id" class="shrink-0">
              <AppLink :to="app.path">{{ app.title }}</AppLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
    <main id="conteudo" class="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <RouterView />
    </main>
    <footer class="border-t border-line/80">
      <div class="mx-auto flex w-full max-w-5xl flex-col gap-1 px-4 py-6 text-sm text-muted sm:px-6">
        <p>Gustavo Godoy · Godoy94</p>
        <p>
          <a
            class="underline decoration-line underline-offset-4 hover:text-ink"
            href="https://github.com/Godoy94"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/Godoy94
          </a>
        </p>
      </div>
    </footer>
  </div>
</template>
