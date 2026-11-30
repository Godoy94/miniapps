import type { ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { miniapps } from '../data/miniapps'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  [
    'inline-flex whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-semibold',
    isActive ? 'bg-ink text-paper' : 'text-muted hover:bg-line/80 hover:text-ink',
  ].join(' ')

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Pular para o conteúdo
      </a>
      <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" className="group inline-flex items-baseline gap-2 rounded-md">
              <span className="font-serif text-2xl tracking-tight text-ink">Miniapps</span>
              <span className="text-sm text-muted group-hover:text-ink">Gustavo Godoy</span>
            </Link>
          </div>
          <nav aria-label="Mini-apps">
            <ul className="flex flex-wrap gap-1.5">
              <li className="shrink-0">
                <NavLink to="/" end className={linkClass}>
                  Início
                </NavLink>
              </li>
              {miniapps.map((app) => (
                <li key={app.id} className="shrink-0">
                  <NavLink to={app.path} className={linkClass}>
                    {app.title}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <main id="conteudo" className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
        {children}
      </main>
      <footer className="border-t border-line/80">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-1 px-4 py-6 text-sm text-muted sm:px-6">
          <p>Gustavo Godoy · Godoy94</p>
          <p>
            <a
              className="underline decoration-line underline-offset-4 hover:text-ink"
              href="https://github.com/Godoy94"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/Godoy94
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}
