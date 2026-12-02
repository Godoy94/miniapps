<script setup lang="ts">
import type { MiniAppId } from '@/data/miniapps'

defineProps<{ id: MiniAppId }>()
</script>

<template>
  <svg
    v-if="id === 'contador'"
    class="h-6 w-6"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M5 7h14M5 12h14M5 17h14M9 4v16M15 4v16" />
  </svg>
  <svg
    v-else-if="id === 'relogio'"
    class="h-6 w-6"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="8" />
    <path d="M12 8v4.5l3 2" />
  </svg>
  <svg
    v-else-if="id === 'calculadora'"
    class="h-6 w-6"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <rect x="5" y="3" width="14" height="18" rx="2" />
    <path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01" />
  </svg>
  <svg
    v-else-if="id === 'cor'"
    class="h-6 w-6"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path
      d="M12 4a8 8 0 1 0 0 16c1.2 0 1.8-.7 1.8-1.5 0-.5-.3-.9-.6-1.2-.3-.3-.6-.6-.6-1.1 0-.8.7-1.2 1.6-1.2H16a4 4 0 0 0 4-4c0-3.6-3.6-7-8-7Z"
    />
    <circle cx="8" cy="10" r="0.8" fill="currentColor" />
    <circle cx="12" cy="8" r="0.8" fill="currentColor" />
    <circle cx="16" cy="10" r="0.8" fill="currentColor" />
  </svg>
  <svg
    v-else
    class="h-6 w-6"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M8 7h11M8 12h11M8 17h11" />
    <path d="M4.5 7.5 5.5 8.5 7.5 6M4.5 12.5 5.5 13.5 7.5 11" />
    <circle cx="5.5" cy="17" r="0.8" fill="currentColor" />
  </svg>
</template>
