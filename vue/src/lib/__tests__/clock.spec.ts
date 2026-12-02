import { describe, expect, it } from 'vitest'
import { readBrasiliaClock } from '../clock'

describe('relógio de Brasília', () => {
  it('formata hora, minuto e segundo no fuso America/Sao_Paulo', () => {
    const clock = readBrasiliaClock(new Date('2026-06-15T18:30:45Z'))
    expect(clock.hours).toBe('15')
    expect(clock.minutes).toBe('30')
    expect(clock.seconds).toBe('45')
    expect(clock.iso.startsWith('2026-06-15T15:30:45')).toBe(true)
  })

  it('completa com zero à esquerda e escreve a data em português', () => {
    const clock = readBrasiliaClock(new Date('2026-01-05T02:04:09Z'))
    expect(clock.hours).toBe('23')
    expect(clock.minutes).toBe('04')
    expect(clock.seconds).toBe('09')
    expect(clock.dateLabel).toMatch(/^Domingo, 4 de janeiro de 2026$/)
  })
})
