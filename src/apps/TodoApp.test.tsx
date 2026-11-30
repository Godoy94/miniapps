import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { TASKS_STORAGE_KEY } from '../lib/tasks'
import { TodoApp } from './TodoApp'

describe('Lista de tarefas', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('adiciona, conclui, remove e ignora vazio', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <TodoApp />
      </MemoryRouter>,
    )

    expect(screen.getByText('Nenhuma tarefa por enquanto.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Adicionar tarefa' }))
    expect(screen.getByText('Nenhuma tarefa por enquanto.')).toBeInTheDocument()

    await user.type(screen.getByLabelText('Nova tarefa'), '   ')
    await user.click(screen.getByRole('button', { name: 'Adicionar tarefa' }))
    expect(screen.getByText('Nenhuma tarefa por enquanto.')).toBeInTheDocument()

    await user.type(screen.getByLabelText('Nova tarefa'), 'Estudar React{enter}')
    expect(screen.getByLabelText('Estudar React')).toBeInTheDocument()
    expect(screen.getByText('1 tarefa pendente')).toBeInTheDocument()

    await user.click(screen.getByLabelText('Estudar React'))
    expect(screen.getByLabelText('Estudar React')).toBeChecked()
    expect(screen.getByText('1 concluída')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Remover Estudar React' }))
    expect(screen.queryByLabelText('Estudar React')).not.toBeInTheDocument()
    expect(screen.getByText('Nenhuma tarefa por enquanto.')).toBeInTheDocument()
  })

  it('recupera a lista salva neste navegador', () => {
    localStorage.setItem(
      TASKS_STORAGE_KEY,
      JSON.stringify([{ id: 'salva', text: 'Ler o README', done: false }]),
    )
    render(
      <MemoryRouter>
        <TodoApp />
      </MemoryRouter>,
    )
    expect(screen.getByLabelText('Ler o README')).toBeInTheDocument()
  })
})
