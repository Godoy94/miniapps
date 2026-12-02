import { describe, expect, it } from 'vitest'
import {
  DIVISION_BY_ZERO,
  backspace,
  clearCalculator,
  initialCalculatorState,
  inputDecimal,
  inputDigit,
  inputEquals,
  inputOperator,
  type CalculatorState,
} from '../calculator'

function press(keys: string): CalculatorState {
  return keys.split('').reduce((state, key) => {
    if (/^\d$/.test(key)) return inputDigit(state, key)
    if (key === ',') return inputDecimal(state)
    if (key === '+') return inputOperator(state, '+')
    if (key === '-') return inputOperator(state, '−')
    if (key === '*') return inputOperator(state, '×')
    if (key === '/') return inputOperator(state, '÷')
    if (key === '=') return inputEquals(state)
    if (key === '<') return backspace(state)
    return state
  }, initialCalculatorState)
}

describe('calculadora', () => {
  it('soma, subtrai, multiplica e divide', () => {
    expect(press('12+7=').display).toBe('19')
    expect(press('8-3=').display).toBe('5')
    expect(press('6*7=').display).toBe('42')
    expect(press('8/2=').display).toBe('4')
  })

  it('calcula na hora ao trocar de operação', () => {
    expect(press('2+3*4=').display).toBe('20')
  })

  it('troca o operador antes do segundo número', () => {
    expect(press('5+-2=').display).toBe('3')
  })

  it('aceita vírgula e evita o erro de 0,1 + 0,2', () => {
    expect(press('0,1+0,2=').display).toBe('0.3')
    expect(press('1,2,3').display).toBe('1.23')
  })

  it('recusa divisão por zero', () => {
    const state = press('1/0=')
    expect(state.error).toBe(DIVISION_BY_ZERO)
    expect(state.display).toBe('0')
  })

  it('trava o visor depois da divisão por zero até limpar ou apagar', () => {
    const broken = press('1/0=')
    expect(inputDigit(broken, '5')).toBe(broken)
    expect(backspace(broken).error).toBeNull()
    expect(backspace(broken).display).toBe('0')
    expect(clearCalculator().error).toBeNull()
  })

  it('apaga o último dígito e limpa tudo', () => {
    expect(press('123<').display).toBe('12')
    expect(press('123<').fresh).toBe(false)
    expect(clearCalculator()).toEqual(initialCalculatorState)
  })

  it('ignora zero à esquerda', () => {
    expect(press('007').display).toBe('7')
  })
})
