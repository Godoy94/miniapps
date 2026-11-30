import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { ClockApp } from './ClockApp'

vi.mock('../lib/clock', () => ({
  readBrasiliaClock: () => ({
    hours: '09',
    minutes: '41',
    seconds: '08',
    dateLabel: 'segunda-feira, 30 de novembro de 2026',
    iso: '2026-11-30T09:41:08',
  }),
}))

describe('Relógio', () => {
  it('mostra o horário de Brasília em três casas', () => {
    render(
      <MemoryRouter>
        <ClockApp />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { name: 'Horário de Brasília' })).toBeInTheDocument()
    const clock = screen.getByRole('timer')
    expect(clock).toHaveAttribute('datetime', '2026-11-30T09:41:08')
    expect(clock).toHaveTextContent('09')
    expect(clock).toHaveTextContent('41')
    expect(clock).toHaveTextContent('08')
    expect(screen.getByText(/30 de novembro de 2026/)).toBeInTheDocument()
  })
})
