import { render, screen } from '@testing-library/vue'
import userEvent from '@testing-library/user-event'
import { createMemoryHistory, createRouter } from 'vue-router'
import { describe, expect, it } from 'vitest'
import App from '@/App.vue'
import { miniapps } from '@/data/miniapps'
import { routes } from '@/router'

async function renderAt(path: string) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes,
  })
  router.push(path)
  await router.isReady()
  return render(App, {
    global: {
      plugins: [router],
    },
  })
}

describe('navegação', () => {
  it('lista os cinco mini-apps na página inicial', async () => {
    await renderAt('/')
    expect(screen.getByRole('heading', { level: 1, name: /Cinco mini-apps/ })).toBeInTheDocument()
    for (const app of miniapps) {
      const links = screen.getAllByRole('link', { name: new RegExp(app.title) })
      expect(links.some((link) => link.getAttribute('href') === app.path)).toBe(true)
    }
  })

  it.each(miniapps)('abre $title', async (app) => {
    await renderAt(app.path)
    expect(screen.getByRole('heading', { level: 1, name: app.title })).toBeInTheDocument()
    expect(screen.getByText(app.description)).toBeInTheDocument()
  })

  it('mostra a página 404 e volta ao início', async () => {
    const user = userEvent.setup()
    await renderAt('/nao-existe')
    expect(screen.getByRole('heading', { name: 'Página não encontrada' })).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: 'Voltar ao início' }))
    expect(screen.getByRole('heading', { level: 1, name: /Cinco mini-apps/ })).toBeInTheDocument()
  })
})
