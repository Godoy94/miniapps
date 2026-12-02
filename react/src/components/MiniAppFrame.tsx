import type { ReactNode } from 'react'
import type { MiniApp } from '../data/miniapps'

type MiniAppFrameProps = {
  app: MiniApp
  children: ReactNode
}

export function MiniAppFrame({ app, children }: MiniAppFrameProps) {
  return (
    <article className="mx-auto flex w-full max-w-xl flex-col gap-6">
      <header className="flex flex-col gap-3">
        <h1 className="font-serif text-4xl tracking-tight sm:text-5xl">{app.title}</h1>
        <p className="text-lg text-muted">{app.description}</p>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {app.origins.map((origin) => (
            <li key={origin.href}>
              <a
                className="font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
                href={origin.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {origin.name}
              </a>
            </li>
          ))}
          {app.live ? (
            <li>
              <a
                className="font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
                href={app.live.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {app.live.name}
              </a>
            </li>
          ) : null}
        </ul>
      </header>
      {children}
    </article>
  )
}
