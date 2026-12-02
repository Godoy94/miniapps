# Miniapps — React

Esta pasta é a versão em React do monorepo. O [README da raiz](../README.md) explica as três versões (React, Angular e Vue) e como rodar cada uma.

Os cinco projetos pequenos do [Gustavo Godoy](https://github.com/Godoy94) viram rotas, com a mesma navegação, a mesma tipografia e os mesmos cuidados de teclado e leitor de tela.

A ideia de cada mini-app continua a do repositório de origem. A reescrita troca o JavaScript solto por componentes e hooks, corrige o que estava quebrado e deixa tudo utilizável no celular.

## Mini-apps

### Contador

Soma, subtrai e zera. O número fica verde acima de zero e vermelho abaixo.

- Origem: [Godoy94/simple-counter](https://github.com/Godoy94/simple-counter) e [Godoy94/CounterSimple](https://github.com/Godoy94/CounterSimple)
- Versão publicada do original: [simple-counter-kohl.vercel.app](https://simple-counter-kohl.vercel.app)
- O que entrou na reescrita: a cor do número. No `simple-counter` havia uma função `colors()`, mas ela só escrevia no console e só era chamada no decremento. O `CounterSimple` é o modelo inicial do Create React App, sem a lógica do contador — a interação veio do `simple-counter`.

![Contador com o valor em verde depois de aumentar](docs/screenshots/contador.png)

### Relógio

Horas, minutos e segundos no horário de Brasília, com a data por extenso.

- Origem: [Godoy94/clockBasic](https://github.com/Godoy94/clockBasic)
- Versão publicada do original: [clock-basic.vercel.app](https://clock-basic.vercel.app)
- O que entrou na reescrita: o fuso `America/Sao_Paulo`. O original usava `Date#getHours()` do computador de quem abria a página, embora o título dissesse “Horário de Brasília”.

![Relógio com horas, minutos e segundos](docs/screenshots/relogio.png)

### Calculadora

As quatro operações, vírgula, apagar o último dígito e limpar. Dá para usar os botões ou o teclado.

- Origem: [Godoy94/pureJSCalculator](https://github.com/Godoy94/pureJSCalculator) e [Godoy94/appCalculator](https://github.com/Godoy94/appCalculator)
- O que entrou na reescrita: as duas calculadoras viraram uma. Do `pureJSCalculator` ficaram os dígitos, as quatro operações, o apagar (`<=`) e o igual. Do `appCalculator` ficaram a vírgula, o AC e o encadeamento (o resultado parcial entra na operação seguinte). O cálculo é aritmético direto — o `appCalculator` usava `eval`. Divisão por zero mostra um aviso em vez de `Infinity`.

![Calculadora com o resultado de uma soma](docs/screenshots/calculadora.png)

### Trocar cor

Um botão troca o painel entre oito cores: amarelo, vermelho, laranja, verde, rosa, azul, branco e roxo. O nome da cor aparece na tela e o texto troca de claro para escuro para continuar legível.

- Origem: [Godoy94/changeColor](https://github.com/Godoy94/changeColor)
- Versão publicada do original: [change-color-three.vercel.app](https://change-color-three.vercel.app)
- O que entrou na reescrita: a troca fica no painel do mini-app, não no `body` da página inteira, para não vazar para as outras rotas. A cor atual não se repete no clique seguinte.

![Painel de cor depois de trocar](docs/screenshots/trocar-cor.png)

### Lista de tarefas simples

Campo “Digite a tarefa”, botão para adicionar e lista numerada. Texto vazio ou só com espaços é ignorado.

- Origem: [Godoy94/todoListVanilla](https://github.com/Godoy94/todoListVanilla)
- O que entrou na reescrita: marcar como concluída, remover um item e guardar a lista neste navegador (`localStorage`, chave `miniapps.tarefas:v1`). O original só acrescentava `<li>`.

![Lista com uma tarefa adicionada](docs/screenshots/tarefas.png)

## Capturas de tela

Página inicial no desktop e no celular:

![Página inicial no desktop](docs/screenshots/inicio-desktop.png)

![Página inicial no celular](docs/screenshots/inicio-mobile.png)

## Stack

- [Vite](https://vite.dev/)
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- [React Router](https://reactrouter.com/) 7
- [Vitest](https://vitest.dev/) e [Testing Library](https://testing-library.com/)

## Como executar

Requisitos: Node.js 22.22 ou mais recente. Os comandos abaixo rodam dentro desta pasta (`react/`).

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

```bash
npm test
npm run build
npm run preview
```

`npm test` roda a suíte uma vez. `npm run build` checa os tipos e gera a pasta `dist`.

## Publicar na Vercel

O projeto é uma SPA. O arquivo `vercel.json` reescreve qualquer caminho para `index.html`, então rotas como `/relogio` continuam funcionando depois do refresh.

1. Importe o repositório na Vercel.
2. A Vercel detecta o Vite sozinha (comando `npm run build`, pasta `dist`).
3. Faça o deploy.

Não há variáveis de ambiente.

## Link ao vivo

> **Em breve.** Depois do deploy, substitua esta linha pela URL da Vercel, por exemplo `https://miniapps-godoy94.vercel.app`.
