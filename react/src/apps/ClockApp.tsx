import { useEffect, useState } from 'react'
import { MiniAppFrame } from '../components/MiniAppFrame'
import { findMiniApp } from '../data/miniapps'
import { readBrasiliaClock } from '../lib/clock'

function ClockFace({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex h-24 w-20 items-center justify-center rounded-2xl border-2 border-clock-edge bg-clock-face font-serif text-4xl text-clock tabular-nums shadow-[6px_6px_0_#e7f5ee] sm:h-32 sm:w-28 sm:text-6xl">
        {value}
      </div>
      <span className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">{label}</span>
    </div>
  )
}

export function ClockApp() {
  const app = findMiniApp('relogio')
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const clock = readBrasiliaClock(now)
  const spoken = `${clock.hours} horas, ${clock.minutes} minutos e ${clock.seconds} segundos, horário de Brasília`

  return (
    <MiniAppFrame app={app}>
      <section className="rounded-3xl border border-line bg-card px-4 py-8 text-center sm:px-8">
        <h2 className="font-serif text-2xl sm:text-3xl">Horário de Brasília</h2>
        <p className="mt-2 text-muted">{clock.dateLabel}</p>
        <time
          dateTime={clock.iso}
          role="timer"
          aria-label={spoken}
          className="mt-8 flex items-center justify-center gap-1 sm:gap-3"
        >
          <ClockFace label="Horas" value={clock.hours} />
          <span aria-hidden="true" className="pb-6 font-serif text-4xl text-clock sm:text-5xl">
            :
          </span>
          <ClockFace label="Minutos" value={clock.minutes} />
          <span aria-hidden="true" className="pb-6 font-serif text-4xl text-clock sm:text-5xl">
            :
          </span>
          <ClockFace label="Segundos" value={clock.seconds} />
        </time>
      </section>
    </MiniAppFrame>
  )
}
