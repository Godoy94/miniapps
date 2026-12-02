<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="mx-auto max-w-xl">
    <p class="text-sm font-semibold tracking-[0.16em] text-accent uppercase">404</p>
    <h1 class="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">Página não encontrada</h1>
    <p class="mt-4 text-lg text-muted">Esse endereço não leva a nenhum mini-app.</p>
    <RouterLink
      to="/"
      class="mt-6 inline-flex rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper"
    >
      Voltar ao início
    </RouterLink>
  </div>
</template>
