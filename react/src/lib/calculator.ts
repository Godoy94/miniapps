export type Operator = '+' | '−' | '×' | '÷'

export type CalculatorState = {
  display: string
  stored: number | null
  operator: Operator | null
  fresh: boolean
  error: string | null
}

export const DIVISION_BY_ZERO = 'Não é possível dividir por zero'

export const initialCalculatorState: CalculatorState = {
  display: '0',
  stored: null,
  operator: null,
  fresh: true,
  error: null,
}

const MAX_DIGITS = 12

export function formatDisplay(value: string): string {
  return value.replace('.', ',')
}

function formatResult(value: number): string {
  if (!Number.isFinite(value)) return 'Erro'
  const precise = Number(value.toPrecision(12))
  const text = String(precise)
  const digits = text.replace('-', '').replace('.', '')
  if (digits.length > MAX_DIGITS) return precise.toExponential(6).replace('+', '')
  return text
}

function digitCount(value: string): number {
  return value.replace('-', '').replace('.', '').length
}

export function inputDigit(state: CalculatorState, digit: string): CalculatorState {
  if (state.error || !/^\d$/.test(digit)) return state
  if (state.fresh || state.display === '0') {
    return { ...state, display: digit, fresh: false, error: null }
  }
  if (digitCount(state.display) >= MAX_DIGITS) return state
  return { ...state, display: state.display + digit }
}

export function inputDecimal(state: CalculatorState): CalculatorState {
  if (state.error) return state
  if (state.fresh) return { ...state, display: '0.', fresh: false }
  if (state.display.includes('.')) return state
  return { ...state, display: `${state.display}.` }
}

function apply(left: number, operator: Operator, right: number): number | 'div0' {
  switch (operator) {
    case '+':
      return left + right
    case '−':
      return left - right
    case '×':
      return left * right
    case '÷':
      return right === 0 ? 'div0' : left / right
    default: {
      const unreachable: never = operator
      return unreachable
    }
  }
}

export function inputOperator(state: CalculatorState, operator: Operator): CalculatorState {
  if (state.error) return state
  const current = Number(state.display)
  if (state.operator && state.stored !== null && !state.fresh) {
    const result = apply(state.stored, state.operator, current)
    if (result === 'div0') {
      return { ...initialCalculatorState, error: DIVISION_BY_ZERO }
    }
    return {
      display: formatResult(result),
      stored: result,
      operator,
      fresh: true,
      error: null,
    }
  }
  return {
    ...state,
    stored: current,
    operator,
    fresh: true,
    error: null,
  }
}

export function inputEquals(state: CalculatorState): CalculatorState {
  if (state.error || state.operator === null || state.stored === null) return state
  const result = apply(state.stored, state.operator, Number(state.display))
  if (result === 'div0') {
    return { ...initialCalculatorState, error: DIVISION_BY_ZERO }
  }
  return {
    display: formatResult(result),
    stored: null,
    operator: null,
    fresh: true,
    error: null,
  }
}

export function clearCalculator(): CalculatorState {
  return initialCalculatorState
}

export function backspace(state: CalculatorState): CalculatorState {
  if (state.error) return initialCalculatorState
  if (state.fresh) return { ...state, display: '0', fresh: true }
  if (state.display.length <= 1) return { ...state, display: '0', fresh: true }
  const next = state.display.slice(0, -1)
  if (next === '' || next === '-') return { ...state, display: '0', fresh: true }
  return { ...state, display: next.endsWith('.') ? next.slice(0, -1) : next }
}

export function expressionLabel(state: CalculatorState): string {
  if (state.operator === null || state.stored === null) return ''
  return `${formatDisplay(formatResult(state.stored))} ${state.operator}`
}
