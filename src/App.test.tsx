import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { App } from './App'
import { miniapps } from './data/miniapps'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('navegação', () => {
  it('lista os cinco mini-apps na página inicial', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { level: 1, name: /Cinco mini-apps/ })).toBeInTheDocument()
    for (const app of miniapps) {
      const links = screen.getAllByRole('link', { name: new RegExp(app.title) })
      expect(links.some((link) => link.getAttribute('href') === app.path)).toBe(true)
    }
  })

  it.each(miniapps)('abre $title', (app) => {
    renderAt(app.path)
    expect(screen.getByRole('heading', { level: 1, name: app.title })).toBeInTheDocument()
    expect(screen.getByText(app.description)).toBeInTheDocument()
  })

  it('mostra a página 404 e volta ao início', async () => {
    const user = userEvent.setup()
    renderAt('/nao-existe')
    expect(screen.getByRole('heading', { name: 'Página não encontrada' })).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: 'Voltar ao início' }))
    expect(screen.getByRole('heading', { level: 1, name: /Cinco mini-apps/ })).toBeInTheDocument()
  })
})
