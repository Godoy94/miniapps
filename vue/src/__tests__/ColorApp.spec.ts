import { render, screen } from '@testing-library/vue'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import ColorApp from '@/apps/ColorApp.vue'
import { PALETTE } from '@/lib/colors'

describe('Trocar cor', () => {
  it('começa no branco e troca para outra cor da paleta', async () => {
    const user = userEvent.setup()
    render(ColorApp)
    const name = screen.getByTestId('color-name')
    expect(name).toHaveTextContent('Branco')
    await user.click(screen.getByRole('button', { name: 'Trocar cor' }))
    const names = PALETTE.map((color) => color.name)
    expect(names).toContain(name.textContent)
    expect(name).not.toHaveTextContent('Branco')
    const panel = screen.getByRole('region', { name: 'Painel de cor' })
    expect(panel).not.toHaveAttribute('data-color', 'white')
  })
})
