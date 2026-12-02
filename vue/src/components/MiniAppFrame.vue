<script setup lang="ts">
import type { MiniApp } from '@/data/miniapps'

defineProps<{ app: MiniApp }>()
</script>

<template>
  <article class="mx-auto flex w-full max-w-xl flex-col gap-6">
    <header class="flex flex-col gap-3">
      <h1 class="font-serif text-4xl tracking-tight sm:text-5xl">{{ app.title }}</h1>
      <p class="text-lg text-muted">{{ app.description }}</p>
      <ul class="flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <li v-for="origin in app.origins" :key="origin.href">
          <a
            class="font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
            :href="origin.href"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ origin.name }}
          </a>
        </li>
        <li v-if="app.live">
          <a
            class="font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
            :href="app.live.href"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ app.live.name }}
          </a>
        </li>
      </ul>
    </header>
    <slot />
  </article>
</template>
