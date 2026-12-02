import { render, screen } from '@testing-library/vue'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import CounterApp from '@/apps/CounterApp.vue'

describe('Contador', () => {
  it('aumenta, diminui e zera, com a cor do sinal', async () => {
    const user = userEvent.setup()
    render(CounterApp)
    const value = screen.getByTestId('contador')
    expect(value).toHaveTextContent('0')
    expect(value).toHaveAttribute('data-sign', 'zero')

    await user.click(screen.getByRole('button', { name: 'Aumentar' }))
    expect(value).toHaveTextContent('1')
    expect(value).toHaveAttribute('data-sign', 'positive')

    await user.click(screen.getByRole('button', { name: 'Diminuir' }))
    await user.click(screen.getByRole('button', { name: 'Diminuir' }))
    expect(value).toHaveTextContent('-1')
    expect(value).toHaveAttribute('data-sign', 'negative')

    await user.click(screen.getByRole('button', { name: 'Zerar' }))
    expect(value).toHaveTextContent('0')
    expect(value).toHaveAttribute('data-sign', 'zero')
  })
})
