import { Route, Routes } from 'react-router-dom'
import { CalculatorApp } from './apps/CalculatorApp'
import { ClockApp } from './apps/ClockApp'
import { ColorApp } from './apps/ColorApp'
import { CounterApp } from './apps/CounterApp'
import { TodoApp } from './apps/TodoApp'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'

export function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/contador" element={<CounterApp />} />
        <Route path="/relogio" element={<ClockApp />} />
        <Route path="/calculadora" element={<CalculatorApp />} />
        <Route path="/trocar-cor" element={<ColorApp />} />
        <Route path="/tarefas" element={<TodoApp />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  )
}
