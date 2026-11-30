import { Link } from 'react-router-dom'
import { MiniAppIcon } from '../components/Icons'
import { miniapps } from '../data/miniapps'

export function HomePage() {
  return (
    <div className="flex flex-col gap-10">
      <header className="max-w-2xl">
        <p className="text-sm font-semibold tracking-[0.16em] text-accent uppercase">Portfólio</p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight text-balance sm:text-6xl">
          Cinco mini-apps, uma só interface
        </h1>
        <p className="mt-4 text-lg text-pretty text-muted sm:text-xl">
          Contador, relógio, calculadora, troca de cor e lista de tarefas. Cada um começou como um
          projeto pequeno em HTML e JavaScript e agora abre por aqui, em React.
        </p>
      </header>
      <ul className="grid gap-4 sm:grid-cols-2">
        {miniapps.map((app) => (
          <li key={app.id}>
            <Link
              to={app.path}
              className="group flex h-full flex-col gap-4 rounded-3xl border border-line bg-card p-5 shadow-[0_1px_0_rgba(28,25,21,0.04)] transition-colors hover:border-accent/40"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                <MiniAppIcon id={app.id} />
              </span>
              <span className="flex flex-col gap-1">
                <span className="font-serif text-2xl tracking-tight text-ink group-hover:text-accent">
                  {app.title}
                </span>
                <span className="text-muted">{app.summary}</span>
              </span>
              <span className="mt-auto text-sm font-semibold text-accent">Abrir</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
