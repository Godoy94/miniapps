<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import MiniAppFrame from '@/components/MiniAppFrame.vue'
import { findMiniApp } from '@/data/miniapps'
import { createTask, loadTasks, pendingLabel, removeTask, saveTasks, toggleTask } from '@/lib/tasks'

const app = findMiniApp('tarefas')
const inputId = useId()
const tasks = ref(loadTasks())
const draft = ref('')
const summary = computed(() => pendingLabel(tasks.value))

watch(tasks, (value) => saveTasks(value), { deep: true, immediate: true })

function onSubmit() {
  const task = createTask(draft.value, globalThis.crypto.randomUUID())
  if (!task) return
  tasks.value = [...tasks.value, task]
  draft.value = ''
}

function onToggle(id: string) {
  tasks.value = toggleTask(tasks.value, id)
}

function onRemove(id: string) {
  tasks.value = removeTask(tasks.value, id)
}
</script>

<template>
  <MiniAppFrame :app="app">
    <section class="rounded-3xl border border-line bg-card p-4 sm:p-6">
      <form class="flex flex-col gap-3 sm:flex-row" @submit.prevent="onSubmit">
        <div class="flex-1">
          <label :for="inputId" class="text-sm font-semibold">Nova tarefa</label>
          <input
            :id="inputId"
            v-model="draft"
            placeholder="Digite a tarefa"
            class="mt-1 w-full rounded-2xl border border-line bg-paper px-4 py-3 text-base outline-none"
            autocomplete="off"
          />
        </div>
        <button
          type="submit"
          class="rounded-2xl bg-accent px-5 py-3 text-base font-semibold text-paper sm:mt-6"
        >
          Adicionar tarefa
        </button>
      </form>
      <p class="mt-4 text-sm text-muted" aria-live="polite">{{ summary }}</p>
      <p v-if="tasks.length === 0" class="mt-6 rounded-2xl bg-paper px-4 py-6 text-center text-muted">
        Nenhuma tarefa por enquanto.
      </p>
      <ol v-else class="mt-4 flex list-decimal flex-col gap-2 pl-5">
        <li
          v-for="task in tasks"
          :key="task.id"
          class="rounded-2xl bg-paper px-3 py-2 marker:text-muted"
        >
          <div class="flex items-start gap-3">
            <input
              :id="`${inputId}-${task.id}`"
              type="checkbox"
              class="mt-1 h-4 w-4 accent-accent"
              :checked="task.done"
              @change="onToggle(task.id)"
            />
            <label
              :for="`${inputId}-${task.id}`"
              class="flex-1 pt-0.5 break-words"
              :class="{ 'text-muted line-through': task.done }"
            >
              {{ task.text }}
            </label>
            <button
              type="button"
              class="rounded-full px-2 py-1 text-sm font-semibold text-danger hover:bg-card"
              :aria-label="`Remover ${task.text}`"
              @click="onRemove(task.id)"
            >
              Remover
            </button>
          </div>
        </li>
      </ol>
    </section>
  </MiniAppFrame>
</template>
