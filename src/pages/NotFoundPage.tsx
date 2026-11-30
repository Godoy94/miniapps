import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-xl">
      <p className="text-sm font-semibold tracking-[0.16em] text-accent uppercase">404</p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">Página não encontrada</h1>
      <p className="mt-4 text-lg text-muted">Esse endereço não leva a nenhum mini-app.</p>
      <Link
        to="/"
        className="mt-6 inline-flex rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper"
      >
        Voltar ao início
      </Link>
    </div>
  )
}
