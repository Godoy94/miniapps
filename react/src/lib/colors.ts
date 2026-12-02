export type PaletteColor = {
  id: string
  name: string
  background: string
  foreground: string
}

export const PALETTE: PaletteColor[] = [
  { id: 'yellow', name: 'Amarelo', background: '#f5c518', foreground: '#1c1915' },
  { id: 'red', name: 'Vermelho', background: '#b42318', foreground: '#fffdf8' },
  { id: 'orange', name: 'Laranja', background: '#c2410c', foreground: '#fffdf8' },
  { id: 'green', name: 'Verde', background: '#067647', foreground: '#fffdf8' },
  { id: 'pink', name: 'Rosa', background: '#be185d', foreground: '#fffdf8' },
  { id: 'blue', name: 'Azul', background: '#175cd3', foreground: '#fffdf8' },
  { id: 'white', name: 'Branco', background: '#ffffff', foreground: '#1c1915' },
  { id: 'purple', name: 'Roxo', background: '#6927da', foreground: '#fffdf8' },
]

export const INITIAL_COLOR = PALETTE.find((color) => color.id === 'white') ?? PALETTE[0]

export function pickColor(currentId: string, random: () => number = Math.random): PaletteColor {
  const others = PALETTE.filter((color) => color.id !== currentId)
  const pool = others.length > 0 ? others : PALETTE
  const index = Math.min(pool.length - 1, Math.max(0, Math.floor(random() * pool.length)))
  return pool[index]
}
