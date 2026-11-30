import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { PALETTE } from '../lib/colors'
import { ColorApp } from './ColorApp'

describe('Trocar cor', () => {
  it('começa no branco e troca para outra cor da paleta', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <ColorApp />
      </MemoryRouter>,
    )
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
