import { render, screen } from '@testing-library/vue'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import TodoApp from '@/apps/TodoApp.vue'
import { TASKS_STORAGE_KEY } from '@/lib/tasks'

describe('Lista de tarefas', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('adiciona, conclui, remove e ignora vazio', async () => {
    const user = userEvent.setup()
    render(TodoApp)

    expect(screen.getByText('Nenhuma tarefa por enquanto.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Adicionar tarefa' }))
    expect(screen.getByText('Nenhuma tarefa por enquanto.')).toBeInTheDocument()

    await user.type(screen.getByLabelText('Nova tarefa'), '   ')
    await user.click(screen.getByRole('button', { name: 'Adicionar tarefa' }))
    expect(screen.getByText('Nenhuma tarefa por enquanto.')).toBeInTheDocument()

    await user.type(screen.getByLabelText('Nova tarefa'), 'Estudar Vue{enter}')
    expect(screen.getByLabelText('Estudar Vue')).toBeInTheDocument()
    expect(screen.getByText('1 tarefa pendente')).toBeInTheDocument()

    await user.click(screen.getByLabelText('Estudar Vue'))
    expect(screen.getByLabelText('Estudar Vue')).toBeChecked()
    expect(screen.getByText('1 concluída')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Remover Estudar Vue' }))
    expect(screen.queryByLabelText('Estudar Vue')).not.toBeInTheDocument()
    expect(screen.getByText('Nenhuma tarefa por enquanto.')).toBeInTheDocument()
  })

  it('recupera a lista salva neste navegador', () => {
    localStorage.setItem(
      TASKS_STORAGE_KEY,
      JSON.stringify([{ id: 'salva', text: 'Ler o README', done: false }]),
    )
    render(TodoApp)
    expect(screen.getByLabelText('Ler o README')).toBeInTheDocument()
  })

  it('descarta um localStorage corrompido', () => {
    localStorage.setItem(TASKS_STORAGE_KEY, '{')
    render(TodoApp)
    expect(screen.getByText('Nenhuma tarefa por enquanto.')).toBeInTheDocument()
  })
})
