<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import MiniAppFrame from '@/components/MiniAppFrame.vue'
import { findMiniApp } from '@/data/miniapps'
import {
  backspace,
  clearCalculator,
  expressionLabel,
  formatDisplay,
  initialCalculatorState,
  inputDecimal,
  inputDigit,
  inputEquals,
  inputOperator,
  type CalculatorState,
  type Operator,
} from '@/lib/calculator'

const KEY_TO_OPERATOR: Record<string, Operator> = {
  '+': '+',
  '-': '−',
  '−': '−',
  '*': '×',
  '×': '×',
  x: '×',
  X: '×',
  '/': '÷',
  '÷': '÷',
}

const app = findMiniApp('calculadora')
const state = ref<CalculatorState>(initialCalculatorState)
const expression = computed(() => expressionLabel(state.value))
const shown = computed(() => state.value.error ?? formatDisplay(state.value.display))

function applyKey(current: CalculatorState, key: string): CalculatorState | null {
  if (/^\d$/.test(key)) return inputDigit(current, key)
  if (key === '.' || key === ',') return inputDecimal(current)
  const operator = KEY_TO_OPERATOR[key]
  if (operator) return inputOperator(current, operator)
  if (key === 'Enter' || key === '=') return inputEquals(current)
  if (key === 'Backspace') return backspace(current)
  if (key === 'Escape') return clearCalculator()
  return null
}

function onKeyDown(event: KeyboardEvent) {
  if (event.metaKey || event.ctrlKey || event.altKey) return
  const target = event.target
  if (target instanceof HTMLElement && target.closest('input, textarea, a')) return
  if (
    (event.key === 'Enter' || event.key === ' ') &&
    target instanceof HTMLElement &&
    target.closest('button')
  ) {
    return
  }
  const next = applyKey(state.value, event.key)
  if (!next || next === state.value) return
  event.preventDefault()
  state.value = next
}

onMounted(() => window.addEventListener('keydown', onKeyDown))
onUnmounted(() => window.removeEventListener('keydown', onKeyDown))
</script>

<template>
  <MiniAppFrame :app="app">
    <section aria-label="Calculadora" class="rounded-3xl border border-line bg-card p-4 sm:p-5">
      <p class="mb-3 text-sm text-muted">Também funciona com o teclado numérico.</p>
      <div class="rounded-2xl bg-ink px-4 py-3 text-right text-paper">
        <p class="min-h-5 text-sm text-paper/70" aria-hidden="true">{{ expression || '\u00a0' }}</p>
        <p role="status" aria-live="polite" class="font-serif text-4xl break-all tabular-nums">
          {{ shown }}
        </p>
      </div>
      <div class="mt-3 grid grid-cols-4 gap-2">
        <button
          type="button"
          aria-label="Limpar"
          class="col-span-2 h-14 rounded-2xl bg-paper text-xl font-semibold text-danger hover:bg-line/70"
          @click="state = clearCalculator()"
        >
          AC
        </button>
        <button
          type="button"
          aria-label="Apagar último dígito"
          class="h-14 rounded-2xl bg-paper text-xl font-semibold text-danger hover:bg-line/70"
          @click="state = backspace(state)"
        >
          ←
        </button>
        <button
          type="button"
          aria-label="Dividir"
          class="h-14 rounded-2xl bg-ink text-xl font-semibold text-paper hover:bg-accent"
          @click="state = inputOperator(state, '÷')"
        >
          ÷
        </button>
        <button
          type="button"
          class="h-14 rounded-2xl bg-paper text-xl font-semibold text-ink hover:bg-line/70"
          @click="state = inputDigit(state, '7')"
        >
          7
        </button>
        <button
          type="button"
          class="h-14 rounded-2xl bg-paper text-xl font-semibold text-ink hover:bg-line/70"
          @click="state = inputDigit(state, '8')"
        >
          8
        </button>
        <button
          type="button"
          class="h-14 rounded-2xl bg-paper text-xl font-semibold text-ink hover:bg-line/70"
          @click="state = inputDigit(state, '9')"
        >
          9
        </button>
        <button
          type="button"
          aria-label="Multiplicar"
          class="h-14 rounded-2xl bg-ink text-xl font-semibold text-paper hover:bg-accent"
          @click="state = inputOperator(state, '×')"
        >
          ×
        </button>
        <button
          type="button"
          class="h-14 rounded-2xl bg-paper text-xl font-semibold text-ink hover:bg-line/70"
          @click="state = inputDigit(state, '4')"
        >
          4
        </button>
        <button
          type="button"
          class="h-14 rounded-2xl bg-paper text-xl font-semibold text-ink hover:bg-line/70"
          @click="state = inputDigit(state, '5')"
        >
          5
        </button>
        <button
          type="button"
          class="h-14 rounded-2xl bg-paper text-xl font-semibold text-ink hover:bg-line/70"
          @click="state = inputDigit(state, '6')"
        >
          6
        </button>
        <button
          type="button"
          aria-label="Subtrair"
          class="h-14 rounded-2xl bg-ink text-xl font-semibold text-paper hover:bg-accent"
          @click="state = inputOperator(state, '−')"
        >
          −
        </button>
        <button
          type="button"
          class="h-14 rounded-2xl bg-paper text-xl font-semibold text-ink hover:bg-line/70"
          @click="state = inputDigit(state, '1')"
        >
          1
        </button>
        <button
          type="button"
          class="h-14 rounded-2xl bg-paper text-xl font-semibold text-ink hover:bg-line/70"
          @click="state = inputDigit(state, '2')"
        >
          2
        </button>
        <button
          type="button"
          class="h-14 rounded-2xl bg-paper text-xl font-semibold text-ink hover:bg-line/70"
          @click="state = inputDigit(state, '3')"
        >
          3
        </button>
        <button
          type="button"
          aria-label="Somar"
          class="h-14 rounded-2xl bg-ink text-xl font-semibold text-paper hover:bg-accent"
          @click="state = inputOperator(state, '+')"
        >
          +
        </button>
        <button
          type="button"
          class="col-span-2 h-14 rounded-2xl bg-paper text-xl font-semibold text-ink hover:bg-line/70"
          @click="state = inputDigit(state, '0')"
        >
          0
        </button>
        <button
          type="button"
          aria-label="Vírgula"
          class="h-14 rounded-2xl bg-paper text-xl font-semibold text-ink hover:bg-line/70"
          @click="state = inputDecimal(state)"
        >
          ,
        </button>
        <button
          type="button"
          aria-label="Igual"
          class="h-14 rounded-2xl bg-accent text-xl font-semibold text-paper hover:bg-ink"
          @click="state = inputEquals(state)"
        >
          =
        </button>
      </div>
    </section>
  </MiniAppFrame>
</template>
