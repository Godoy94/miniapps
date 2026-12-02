<script setup lang="ts">
import { RouterLink } from 'vue-router'

defineProps<{
  to: string
  exact?: boolean
}>()

const active =
  'inline-flex whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-semibold bg-ink text-paper'
const idle =
  'inline-flex whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-semibold text-muted hover:bg-line/80 hover:text-ink'
</script>

<template>
  <RouterLink v-slot="{ href, navigate, isActive, isExactActive }" :to="to" custom>
    <a :href="href" :class="(exact ? isExactActive : isActive) ? active : idle" @click="navigate">
      <slot />
    </a>
  </RouterLink>
</template>
