<script setup lang="ts">
import { ref } from 'vue'
import MiniAppFrame from '@/components/MiniAppFrame.vue'
import { findMiniApp } from '@/data/miniapps'
import { INITIAL_COLOR, pickColor, type PaletteColor } from '@/lib/colors'

const app = findMiniApp('cor')
const color = ref<PaletteColor>(INITIAL_COLOR)

function nextColor() {
  color.value = pickColor(color.value.id)
}
</script>

<template>
  <MiniAppFrame :app="app">
    <section
      aria-label="Painel de cor"
      :data-color="color.id"
      class="flex min-h-72 flex-col items-center justify-center gap-6 rounded-3xl border border-line px-6 py-12 text-center"
      :style="{ backgroundColor: color.background, color: color.foreground }"
    >
      <p class="text-sm font-semibold tracking-[0.16em] uppercase">Cor atual</p>
      <p data-testid="color-name" class="font-serif text-5xl tracking-tight">{{ color.name }}</p>
      <button
        type="button"
        class="rounded-full px-6 py-3 text-base font-semibold"
        :style="{ backgroundColor: color.foreground, color: color.background }"
        @click="nextColor"
      >
        Trocar cor
      </button>
    </section>
  </MiniAppFrame>
</template>
