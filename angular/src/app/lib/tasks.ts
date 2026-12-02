export type Task = {
  id: string
  text: string
  done: boolean
}

export const TASKS_STORAGE_KEY = 'miniapps.tarefas:v1'

export function createTask(text: string, id: string): Task | null {
  const trimmed = text.trim()
  if (!trimmed) return null
  return { id, text: trimmed, done: false }
}

export function toggleTask(tasks: Task[], id: string): Task[] {
  return tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
}

export function removeTask(tasks: Task[], id: string): Task[] {
  return tasks.filter((task) => task.id !== id)
}

export function pendingLabel(tasks: Task[]): string {
  const pending = tasks.filter((task) => !task.done).length
  const done = tasks.length - pending
  if (tasks.length === 0) return 'Nenhuma tarefa na lista'
  if (pending === 0) return done === 1 ? '1 concluída' : `${done} concluídas`
  if (done === 0) return pending === 1 ? '1 tarefa pendente' : `${pending} tarefas pendentes`
  const pendingText = pending === 1 ? '1 pendente' : `${pending} pendentes`
  const doneText = done === 1 ? '1 concluída' : `${done} concluídas`
  return `${pendingText} · ${doneText}`
}

function isTask(value: unknown): value is Task {
  if (!value || typeof value !== 'object') return false
  const task = value as Record<string, unknown>
  return typeof task['id'] === 'string' && typeof task['text'] === 'string' && typeof task['done'] === 'boolean'
}

export function loadTasks(storage: Pick<Storage, 'getItem'> | null = safeStorage()): Task[] {
  if (!storage) return []
  try {
    const raw = storage.getItem(TASKS_STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isTask).map((task) => ({ id: task.id, text: task.text, done: task.done }))
  } catch {
    return []
  }
}

export function saveTasks(tasks: Task[], storage: Pick<Storage, 'setItem'> | null = safeStorage()): void {
  if (!storage) return
  try {
    const minimal = tasks.map(({ id, text, done }) => ({ id, text, done }))
    storage.setItem(TASKS_STORAGE_KEY, JSON.stringify(minimal))
  } catch {
    // Navegador privado, cota estourada ou storage desligado.
  }
}

function safeStorage(): Storage | null {
  try {
    return globalThis.localStorage
  } catch {
    return null
  }
}
