import { useState } from 'react'
import { MiniAppFrame } from '../components/MiniAppFrame'
import { findMiniApp } from '../data/miniapps'

type Sign = 'positive' | 'negative' | 'zero'

function signOf(count: number): Sign {
  if (count > 0) return 'positive'
  if (count < 0) return 'negative'
  return 'zero'
}

const signClass: Record<Sign, string> = {
  positive: 'text-accent',
  negative: 'text-danger',
  zero: 'text-ink',
}

export function CounterApp() {
  const app = findMiniApp('contador')
  const [count, setCount] = useState(0)
  const sign = signOf(count)

  return (
    <MiniAppFrame app={app}>
      <section className="rounded-3xl border border-line bg-card px-4 py-10 text-center shadow-[0_1px_0_rgba(28,25,21,0.04)]">
        <p className="text-sm font-semibold tracking-[0.14em] text-muted uppercase">Valor</p>
        <p
          data-testid="contador"
          data-sign={sign}
          aria-live="polite"
          aria-atomic="true"
          className={`mt-2 font-serif text-7xl tabular-nums sm:text-8xl ${signClass[sign]}`}
        >
          {count}
        </p>
        <div className="mx-auto mt-8 grid max-w-md grid-cols-3 gap-2">
          <button
            type="button"
            className="rounded-full border border-line bg-paper px-3 py-3 text-base font-semibold hover:border-ink"
            onClick={() => setCount((value) => value - 1)}
          >
            Diminuir
          </button>
          <button
            type="button"
            className="rounded-full border border-line bg-paper px-3 py-3 text-base font-semibold hover:border-ink"
            onClick={() => setCount(0)}
          >
            Zerar
          </button>
          <button
            type="button"
            className="rounded-full bg-ink px-3 py-3 text-base font-semibold text-paper hover:bg-accent"
            onClick={() => setCount((value) => value + 1)}
          >
            Aumentar
          </button>
        </div>
      </section>
    </MiniAppFrame>
  )
}
