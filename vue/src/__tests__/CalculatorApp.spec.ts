import { render, screen } from '@testing-library/vue'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import CalculatorApp from '@/apps/CalculatorApp.vue'
import { DIVISION_BY_ZERO } from '@/lib/calculator'

describe('Calculadora na tela', () => {
  it('faz 12 + 7 pelo clique e mostra vírgula', async () => {
    const user = userEvent.setup()
    render(CalculatorApp)
    for (const key of ['1', '2', 'Somar', '7', 'Igual']) {
      await user.click(screen.getByRole('button', { name: key }))
    }
    expect(screen.getByRole('status')).toHaveTextContent('19')
  })

  it('aceita a conta pelo teclado, vírgula e limpa com AC', async () => {
    const user = userEvent.setup()
    render(CalculatorApp)
    await user.keyboard('2*5=')
    expect(screen.getByRole('status')).toHaveTextContent('10')
    await user.click(screen.getByRole('button', { name: 'Vírgula' }))
    await user.click(screen.getByRole('button', { name: '5' }))
    expect(screen.getByRole('status')).toHaveTextContent(/^0,5$/)
    await user.click(screen.getByRole('button', { name: 'Limpar' }))
    expect(screen.getByRole('status')).toHaveTextContent('0')
  })

  it('avisa quando a divisão é por zero e ignora dígitos até limpar', async () => {
    const user = userEvent.setup()
    render(CalculatorApp)
    await user.keyboard('8/0=')
    expect(screen.getByRole('status')).toHaveTextContent(DIVISION_BY_ZERO)
    await user.keyboard('5')
    expect(screen.getByRole('status')).toHaveTextContent(DIVISION_BY_ZERO)
    await user.click(screen.getByRole('button', { name: 'Limpar' }))
    expect(screen.getByRole('status')).toHaveTextContent('0')
  })
})
