import { useState } from 'react'
import { MiniAppFrame } from '../components/MiniAppFrame'
import { findMiniApp } from '../data/miniapps'
import { INITIAL_COLOR, pickColor, type PaletteColor } from '../lib/colors'

export function ColorApp() {
  const app = findMiniApp('cor')
  const [color, setColor] = useState<PaletteColor>(INITIAL_COLOR)

  return (
    <MiniAppFrame app={app}>
      <section
        aria-label="Painel de cor"
        data-color={color.id}
        className="flex min-h-72 flex-col items-center justify-center gap-6 rounded-3xl border border-line px-6 py-12 text-center"
        style={{ backgroundColor: color.background, color: color.foreground }}
      >
        <p className="text-sm font-semibold tracking-[0.16em] uppercase">Cor atual</p>
        <p data-testid="color-name" className="font-serif text-5xl tracking-tight">
          {color.name}
        </p>
        <button
          type="button"
          className="rounded-full px-6 py-3 text-base font-semibold"
          style={{ backgroundColor: color.foreground, color: color.background }}
          onClick={() => setColor((current) => pickColor(current.id))}
        >
          Trocar cor
        </button>
      </section>
    </MiniAppFrame>
  )
}
