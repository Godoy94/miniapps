export type MiniAppId = 'contador' | 'relogio' | 'calculadora' | 'cor' | 'tarefas'

export type MiniAppLink = {
  name: string
  href: string
}

export type MiniApp = {
  id: MiniAppId
  title: string
  path: string
  summary: string
  description: string
  origins: MiniAppLink[]
  live?: MiniAppLink
}

export const miniapps: MiniApp[] = [
  {
    id: 'contador',
    title: 'Contador',
    path: '/contador',
    summary: 'Some, subtraia e zere. A cor acompanha o sinal do número.',
    description: 'Aumente, diminua ou zere. Acima de zero o número fica verde; abaixo, vermelho.',
    origins: [
      { name: 'simple-counter', href: 'https://github.com/Godoy94/simple-counter' },
      { name: 'CounterSimple', href: 'https://github.com/Godoy94/CounterSimple' },
    ],
    live: {
      name: 'Versão publicada',
      href: 'https://simple-counter-kohl.vercel.app',
    },
  },
  {
    id: 'relogio',
    title: 'Relógio',
    path: '/relogio',
    summary: 'Horas, minutos e segundos no horário de Brasília.',
    description: 'Três casas — hora, minuto e segundo — atualizadas no fuso de Brasília.',
    origins: [{ name: 'clockBasic', href: 'https://github.com/Godoy94/clockBasic' }],
    live: {
      name: 'Versão publicada',
      href: 'https://clock-basic.vercel.app',
    },
  },
  {
    id: 'calculadora',
    title: 'Calculadora',
    path: '/calculadora',
    summary: 'Quatro operações, vírgula, apagar e limpar.',
    description: 'Digite pelo mouse ou pelo teclado: soma, subtração, multiplicação e divisão.',
    origins: [
      { name: 'pureJSCalculator', href: 'https://github.com/Godoy94/pureJSCalculator' },
      { name: 'appCalculator', href: 'https://github.com/Godoy94/appCalculator' },
    ],
  },
  {
    id: 'cor',
    title: 'Trocar cor',
    path: '/trocar-cor',
    summary: 'Um toque troca o painel entre oito cores.',
    description: 'A mesma lista de cores do projeto original, agora com o nome escrito na tela.',
    origins: [{ name: 'changeColor', href: 'https://github.com/Godoy94/changeColor' }],
    live: {
      name: 'Versão publicada',
      href: 'https://change-color-three.vercel.app',
    },
  },
  {
    id: 'tarefas',
    title: 'Lista de tarefas',
    path: '/tarefas',
    summary: 'Anote, conclua e apague. A lista fica salva neste navegador.',
    description: 'Escreva a tarefa e adicione. Dá para marcar como concluída e remover.',
    origins: [{ name: 'todoListVanilla', href: 'https://github.com/Godoy94/todoListVanilla' }],
  },
]

export function findMiniApp(id: MiniAppId): MiniApp {
  const app = miniapps.find((item) => item.id === id)
  if (!app) {
    throw new Error(`Mini-app desconhecido: ${id}`)
  }
  return app
}
