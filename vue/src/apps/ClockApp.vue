<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import MiniAppFrame from '@/components/MiniAppFrame.vue'
import { findMiniApp } from '@/data/miniapps'
import { readBrasiliaClock } from '@/lib/clock'

const app = findMiniApp('relogio')
const now = ref(new Date())
let timer = 0

onMounted(() => {
  timer = window.setInterval(() => {
    now.value = new Date()
  }, 1000)
})

onUnmounted(() => {
  window.clearInterval(timer)
})

const clock = computed(() => readBrasiliaClock(now.value))
const spoken = computed(
  () =>
    `${clock.value.hours} horas, ${clock.value.minutes} minutos e ${clock.value.seconds} segundos, horário de Brasília`,
)
</script>

<template>
  <MiniAppFrame :app="app">
    <section class="rounded-3xl border border-line bg-card px-4 py-8 text-center sm:px-8">
      <h2 class="font-serif text-2xl sm:text-3xl">Horário de Brasília</h2>
      <p class="mt-2 text-muted">{{ clock.dateLabel }}</p>
      <time
        :datetime="clock.iso"
        role="timer"
        :aria-label="spoken"
        class="mt-8 flex items-center justify-center gap-1 sm:gap-3"
      >
        <span class="flex flex-col items-center gap-2">
          <span
            class="flex h-24 w-20 items-center justify-center rounded-2xl border-2 border-clock-edge bg-clock-face font-serif text-4xl text-clock tabular-nums shadow-[6px_6px_0_#e7f5ee] sm:h-32 sm:w-28 sm:text-6xl"
          >
            {{ clock.hours }}
          </span>
          <span class="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Horas</span>
        </span>
        <span aria-hidden="true" class="pb-6 font-serif text-4xl text-clock sm:text-5xl">:</span>
        <span class="flex flex-col items-center gap-2">
          <span
            class="flex h-24 w-20 items-center justify-center rounded-2xl border-2 border-clock-edge bg-clock-face font-serif text-4xl text-clock tabular-nums shadow-[6px_6px_0_#e7f5ee] sm:h-32 sm:w-28 sm:text-6xl"
          >
            {{ clock.minutes }}
          </span>
          <span class="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Minutos</span>
        </span>
        <span aria-hidden="true" class="pb-6 font-serif text-4xl text-clock sm:text-5xl">:</span>
        <span class="flex flex-col items-center gap-2">
          <span
            class="flex h-24 w-20 items-center justify-center rounded-2xl border-2 border-clock-edge bg-clock-face font-serif text-4xl text-clock tabular-nums shadow-[6px_6px_0_#e7f5ee] sm:h-32 sm:w-28 sm:text-6xl"
          >
            {{ clock.seconds }}
          </span>
          <span class="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Segundos</span>
        </span>
      </time>
    </section>
  </MiniAppFrame>
</template>
