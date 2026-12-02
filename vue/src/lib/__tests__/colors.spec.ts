import { describe, expect, it } from 'vitest'
import { PALETTE, pickColor } from '../colors'

describe('troca de cor', () => {
  it('mantém as oito cores do projeto original', () => {
    expect(PALETTE.map((color) => color.id)).toEqual([
      'yellow',
      'red',
      'orange',
      'green',
      'pink',
      'blue',
      'white',
      'purple',
    ])
  })

  it('escolhe outra cor e não repete a atual', () => {
    const next = pickColor('white', () => 0)
    expect(next.id).not.toBe('white')
    expect(PALETTE.some((color) => color.id === next.id)).toBe(true)
  })

  it('usa o fim da lista quando o aleatório chega em 1', () => {
    const next = pickColor('yellow', () => 0.999)
    expect(next.id).toBe('purple')
  })
})
