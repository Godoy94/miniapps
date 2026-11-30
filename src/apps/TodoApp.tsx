import { useEffect, useId, useState, type FormEvent } from 'react'
import { MiniAppFrame } from '../components/MiniAppFrame'
import { findMiniApp } from '../data/miniapps'
import { createTask, loadTasks, pendingLabel, removeTask, saveTasks, toggleTask, type Task } from '../lib/tasks'

export function TodoApp() {
  const app = findMiniApp('tarefas')
  const inputId = useId()
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks())
  const [draft, setDraft] = useState('')

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const task = createTask(draft, globalThis.crypto.randomUUID())
    if (!task) return
    setTasks((current) => [...current, task])
    setDraft('')
  }

  return (
    <MiniAppFrame app={app}>
      <section className="rounded-3xl border border-line bg-card p-4 sm:p-6">
        <form className="flex flex-col gap-3 sm:flex-row" onSubmit={onSubmit}>
          <div className="flex-1">
            <label htmlFor={inputId} className="text-sm font-semibold">
              Nova tarefa
            </label>
            <input
              id={inputId}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Digite a tarefa"
              className="mt-1 w-full rounded-2xl border border-line bg-paper px-4 py-3 text-base outline-none"
              autoComplete="off"
            />
          </div>
          <button
            type="submit"
            className="rounded-2xl bg-accent px-5 py-3 text-base font-semibold text-paper sm:mt-6"
          >
            Adicionar tarefa
          </button>
        </form>
        <p className="mt-4 text-sm text-muted" aria-live="polite">
          {pendingLabel(tasks)}
        </p>
        {tasks.length === 0 ? (
          <p className="mt-6 rounded-2xl bg-paper px-4 py-6 text-center text-muted">
            Nenhuma tarefa por enquanto.
          </p>
        ) : (
          <ol className="mt-4 flex list-decimal flex-col gap-2 pl-5">
            {tasks.map((task) => {
              const checkboxId = `${inputId}-${task.id}`
              return (
                <li key={task.id} className="rounded-2xl bg-paper px-3 py-2 marker:text-muted">
                  <div className="flex items-start gap-3">
                    <input
                      id={checkboxId}
                      type="checkbox"
                      checked={task.done}
                      onChange={() => setTasks((current) => toggleTask(current, task.id))}
                      className="mt-1 h-4 w-4 accent-accent"
                    />
                    <label
                      htmlFor={checkboxId}
                      className={`flex-1 pt-0.5 break-words ${task.done ? 'text-muted line-through' : ''}`}
                    >
                      {task.text}
                    </label>
                    <button
                      type="button"
                      className="rounded-full px-2 py-1 text-sm font-semibold text-danger hover:bg-card"
                      aria-label={`Remover ${task.text}`}
                      onClick={() => setTasks((current) => removeTask(current, task.id))}
                    >
                      Remover
                    </button>
                  </div>
                </li>
              )
            })}
          </ol>
        )}
      </section>
    </MiniAppFrame>
  )
}
