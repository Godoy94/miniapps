import { describe, expect, it } from 'vitest'
import {
  TASKS_STORAGE_KEY,
  createTask,
  loadTasks,
  pendingLabel,
  removeTask,
  saveTasks,
  toggleTask,
  type Task,
} from './tasks'

function memoryStorage(initial: Record<string, string> = {}) {
  const data = { ...initial }
  return {
    data,
    getItem(key: string) {
      return Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null
    },
    setItem(key: string, value: string) {
      data[key] = value
    },
  }
}

describe('lista de tarefas', () => {
  it('ignora texto vazio e recorta espaços', () => {
    expect(createTask('   ', '1')).toBeNull()
    expect(createTask('  comprar pão  ', '2')).toEqual({
      id: '2',
      text: 'comprar pão',
      done: false,
    })
  })

  it('marca e remove sem mexer nas outras', () => {
    const tasks: Task[] = [
      { id: 'a', text: 'Uma', done: false },
      { id: 'b', text: 'Duas', done: false },
    ]
    expect(toggleTask(tasks, 'b')[1]).toMatchObject({ id: 'b', done: true })
    expect(toggleTask(tasks, 'b')[0].done).toBe(false)
    expect(removeTask(tasks, 'a')).toEqual([tasks[1]])
  })

  it('conta as pendentes em português', () => {
    expect(pendingLabel([])).toBe('Nenhuma tarefa na lista')
    expect(pendingLabel([{ id: '1', text: 'A', done: false }])).toBe('1 tarefa pendente')
    expect(
      pendingLabel([
        { id: '1', text: 'A', done: true },
        { id: '2', text: 'B', done: false },
        { id: '3', text: 'C', done: false },
      ]),
    ).toBe('2 pendentes · 1 concluída')
    expect(pendingLabel([{ id: '1', text: 'A', done: true }])).toBe('1 concluída')
  })

  it('salva só id, texto e conclusão e descarta lixo', () => {
    const storage = memoryStorage()
    const tasks = [{ id: '1', text: 'Estudar', done: false }]
    saveTasks(tasks, storage)
    expect(JSON.parse(storage.data[TASKS_STORAGE_KEY])).toEqual(tasks)
    expect(loadTasks(storage)).toEqual(tasks)

    const broken = memoryStorage({
      [TASKS_STORAGE_KEY]: JSON.stringify([{ id: 1 }, { id: 'ok', text: 'Vale', done: true }, 'x']),
    })
    expect(loadTasks(broken)).toEqual([{ id: 'ok', text: 'Vale', done: true }])
    expect(loadTasks(memoryStorage({ [TASKS_STORAGE_KEY]: '{' }))).toEqual([])
  })
})
