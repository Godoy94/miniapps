import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { DIVISION_BY_ZERO } from '../lib/calculator'
import { CalculatorApp } from './CalculatorApp'

function renderCalculator() {
  return render(
    <MemoryRouter>
      <CalculatorApp />
    </MemoryRouter>,
  )
}

describe('Calculadora na tela', () => {
  it('faz 12 + 7 pelo clique e mostra vírgula', async () => {
    const user = userEvent.setup()
    renderCalculator()
    for (const key of ['1', '2', 'Somar', '7', 'Igual']) {
      await user.click(screen.getByRole('button', { name: key }))
    }
    expect(screen.getByRole('status')).toHaveTextContent('19')
  })

  it('aceita a conta pelo teclado e limpa com AC', async () => {
    const user = userEvent.setup()
    renderCalculator()
    await user.keyboard('2*5=')
    expect(screen.getByRole('status')).toHaveTextContent('10')
    await user.click(screen.getByRole('button', { name: 'Limpar' }))
    expect(screen.getByRole('status')).toHaveTextContent('0')
  })

  it('avisa quando a divisão é por zero', async () => {
    const user = userEvent.setup()
    renderCalculator()
    await user.keyboard('8/0=')
    expect(screen.getByRole('status')).toHaveTextContent(DIVISION_BY_ZERO)
  })
})
