<script setup lang="ts">
import { computed, ref } from 'vue'
import MiniAppFrame from '@/components/MiniAppFrame.vue'
import { findMiniApp } from '@/data/miniapps'

type Sign = 'positive' | 'negative' | 'zero'

const app = findMiniApp('contador')
const count = ref(0)

const sign = computed<Sign>(() => {
  if (count.value > 0) return 'positive'
  if (count.value < 0) return 'negative'
  return 'zero'
})

const signClass: Record<Sign, string> = {
  positive: 'text-accent',
  negative: 'text-danger',
  zero: 'text-ink',
}
</script>

<template>
  <MiniAppFrame :app="app">
    <section
      class="rounded-3xl border border-line bg-card px-4 py-10 text-center shadow-[0_1px_0_rgba(28,25,21,0.04)]"
    >
      <p class="text-sm font-semibold tracking-[0.14em] text-muted uppercase">Valor</p>
      <p
        data-testid="contador"
        :data-sign="sign"
        aria-live="polite"
        aria-atomic="true"
        class="mt-2 font-serif text-7xl tabular-nums sm:text-8xl"
        :class="signClass[sign]"
      >
        {{ count }}
      </p>
      <div class="mx-auto mt-8 grid max-w-md grid-cols-3 gap-2">
        <button
          type="button"
          class="rounded-full border border-line bg-paper px-3 py-3 text-base font-semibold hover:border-ink"
          @click="count -= 1"
        >
          Diminuir
        </button>
        <button
          type="button"
          class="rounded-full border border-line bg-paper px-3 py-3 text-base font-semibold hover:border-ink"
          @click="count = 0"
        >
          Zerar
        </button>
        <button
          type="button"
          class="rounded-full bg-ink px-3 py-3 text-base font-semibold text-paper hover:bg-accent"
          @click="count += 1"
        >
          Aumentar
        </button>
      </div>
    </section>
  </MiniAppFrame>
</template>
