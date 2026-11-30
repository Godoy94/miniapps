import { useEffect, useRef, useState } from 'react'
import { MiniAppFrame } from '../components/MiniAppFrame'
import { findMiniApp } from '../data/miniapps'
import {
  backspace,
  clearCalculator,
  expressionLabel,
  formatDisplay,
  initialCalculatorState,
  inputDecimal,
  inputDigit,
  inputEquals,
  inputOperator,
  type CalculatorState,
  type Operator,
} from '../lib/calculator'

const KEY_TO_OPERATOR: Record<string, Operator> = {
  '+': '+',
  '-': '−',
  '−': '−',
  '*': '×',
  '×': '×',
  x: '×',
  X: '×',
  '/': '÷',
  '÷': '÷',
}

type KeyVariant = 'digit' | 'operation' | 'clear' | 'equals'

const variantClass: Record<KeyVariant, string> = {
  digit: 'bg-paper text-ink hover:bg-line/70',
  operation: 'bg-ink text-paper hover:bg-accent',
  clear: 'bg-paper text-danger hover:bg-line/70',
  equals: 'bg-accent text-paper hover:bg-ink',
}

function KeyButton({
  label,
  ariaLabel,
  onPress,
  variant = 'digit',
  className = '',
}: {
  label: string
  ariaLabel?: string
  onPress: () => void
  variant?: KeyVariant
  className?: string
}) {
  return (
    <button
      type="button"
      aria-label={ariaLabel ?? label}
      onClick={onPress}
      className={`h-14 rounded-2xl text-xl font-semibold ${variantClass[variant]} ${className}`}
    >
      {label}
    </button>
  )
}

function applyKey(state: CalculatorState, key: string): CalculatorState | null {
  if (/^\d$/.test(key)) return inputDigit(state, key)
  if (key === '.' || key === ',') return inputDecimal(state)
  const operator = KEY_TO_OPERATOR[key]
  if (operator) return inputOperator(state, operator)
  if (key === 'Enter' || key === '=') return inputEquals(state)
  if (key === 'Backspace') return backspace(state)
  if (key === 'Escape') return clearCalculator()
  return null
}

export function CalculatorApp() {
  const app = findMiniApp('calculadora')
  const [state, setState] = useState<CalculatorState>(initialCalculatorState)
  const stateRef = useRef(state)
  stateRef.current = state

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target
      if (target instanceof HTMLElement && target.closest('input, textarea, a')) return
      if (
        (event.key === 'Enter' || event.key === ' ') &&
        target instanceof HTMLElement &&
        target.closest('button')
      ) {
        return
      }
      const next = applyKey(stateRef.current, event.key)
      if (!next || next === stateRef.current) return
      event.preventDefault()
      setState(next)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const expression = expressionLabel(state)
  const shown = state.error ?? formatDisplay(state.display)

  return (
    <MiniAppFrame app={app}>
      <section aria-label="Calculadora" className="rounded-3xl border border-line bg-card p-4 sm:p-5">
        <p className="mb-3 text-sm text-muted">Também funciona com o teclado numérico.</p>
        <div className="rounded-2xl bg-ink px-4 py-3 text-right text-paper">
          <p className="min-h-5 text-sm text-paper/70" aria-hidden="true">
            {expression || '\u00a0'}
          </p>
          <p role="status" aria-live="polite" className="font-serif text-4xl break-all tabular-nums">
            {shown}
          </p>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2">
          <KeyButton
            label="AC"
            ariaLabel="Limpar"
            variant="clear"
            className="col-span-2"
            onPress={() => setState(clearCalculator())}
          />
          <KeyButton label="←" ariaLabel="Apagar último dígito" variant="clear" onPress={() => setState(backspace)} />
          <KeyButton label="÷" ariaLabel="Dividir" variant="operation" onPress={() => setState((s) => inputOperator(s, '÷'))} />
          <KeyButton label="7" onPress={() => setState((s) => inputDigit(s, '7'))} />
          <KeyButton label="8" onPress={() => setState((s) => inputDigit(s, '8'))} />
          <KeyButton label="9" onPress={() => setState((s) => inputDigit(s, '9'))} />
          <KeyButton label="×" ariaLabel="Multiplicar" variant="operation" onPress={() => setState((s) => inputOperator(s, '×'))} />
          <KeyButton label="4" onPress={() => setState((s) => inputDigit(s, '4'))} />
          <KeyButton label="5" onPress={() => setState((s) => inputDigit(s, '5'))} />
          <KeyButton label="6" onPress={() => setState((s) => inputDigit(s, '6'))} />
          <KeyButton label="−" ariaLabel="Subtrair" variant="operation" onPress={() => setState((s) => inputOperator(s, '−'))} />
          <KeyButton label="1" onPress={() => setState((s) => inputDigit(s, '1'))} />
          <KeyButton label="2" onPress={() => setState((s) => inputDigit(s, '2'))} />
          <KeyButton label="3" onPress={() => setState((s) => inputDigit(s, '3'))} />
          <KeyButton label="+" ariaLabel="Somar" variant="operation" onPress={() => setState((s) => inputOperator(s, '+'))} />
          <KeyButton label="0" className="col-span-2" onPress={() => setState((s) => inputDigit(s, '0'))} />
          <KeyButton label="," ariaLabel="Vírgula" onPress={() => setState(inputDecimal)} />
          <KeyButton label="=" ariaLabel="Igual" variant="equals" onPress={() => setState(inputEquals)} />
        </div>
      </section>
    </MiniAppFrame>
  )
}
