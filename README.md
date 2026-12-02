# Miniapps

[![CI](https://github.com/Godoy94/miniapps/actions/workflows/ci.yml/badge.svg)](https://github.com/Godoy94/miniapps/actions/workflows/ci.yml)

Os cinco mini-apps do [Gustavo Godoy](https://github.com/Godoy94) — contador, relógio, calculadora, troca de cor e lista de tarefas — escritos três vezes, uma em cada framework. A ideia, o texto, as rotas e o visual são os mesmos. O que muda é a ferramenta.

Cada um nasceu como uma página solta em HTML e JavaScript. A primeira reunião foi a versão em React. Este repositório guarda essa versão e as equivalentes em Angular e Vue, para o mesmo conjunto existir nos três.

## O que cada mini-app faz

- **Contador.** Soma, subtrai e zera. Acima de zero o número fica verde; abaixo, vermelho.
- **Relógio.** Horas, minutos e segundos no fuso de Brasília, com a data por extenso.
- **Calculadora.** As quatro operações, vírgula, apagar o último dígito e limpar. Dá para usar os botões ou o teclado. Dividir por zero mostra um aviso, em vez de um infinito.
- **Trocar cor.** Um botão troca o painel entre oito cores. O nome aparece na tela e o texto muda de claro para escuro para continuar legível. A cor atual não se repete no clique seguinte.
- **Lista de tarefas.** Campo para digitar, botão para adicionar e lista numerada. Texto vazio ou só com espaços é ignorado. Dá para marcar como concluída, remover, e a lista fica salva neste navegador.

A história de cada repositório de origem, com os links, está no [README da versão React](react/README.md).

![Página inicial](react/docs/screenshots/inicio-desktop.png)

## As três pastas

| Pasta | O que tem |
| --- | --- |
| [`react/`](react/) | React 19, Vite, TypeScript, Tailwind CSS 4, React Router e Vitest |
| [`angular/`](angular/) | Angular 22, componentes standalone, sem Zone.js, Tailwind CSS 4 e Vitest |
| [`vue/`](vue/) | Vue 3, Vite, TypeScript, Vue Router, Tailwind CSS 4 e Vitest |

Cada pasta é um projeto completo, com o próprio `package.json`. Não precisa instalar a raiz: entre na pasta da versão que você quer ver.

## Como rodar

Requisito: Node.js 22.23 ou mais recente. O Angular desta safra pede pelo menos 22.22.

```bash
cd react
npm install
npm run dev
```

Troque `react` por `angular` ou `vue`. O endereço local aparece no terminal. Em geral o React abre em `http://localhost:5173`, o Vue na porta seguinte se a 5173 estiver ocupada, e o Angular em `http://localhost:4200`.

Para gerar o build e rodar os testes, na mesma pasta:

```bash
npm test
npm run build
```

`npm test` executa a suíte uma vez e termina. `npm run build` confere os tipos e escreve a pasta `dist` (no Angular, o site fica em `dist/angular/browser`).

Os testes cobrem a lógica e a tela de cada mini-app, inclusive os casos chatos: divisão por zero, vírgula repetida, texto vazio na lista, cor que não pode se repetir, e o horário de Brasília perto da meia-noite.

## Integração contínua

O workflow [CI](https://github.com/Godoy94/miniapps/actions/workflows/ci.yml) instala, compila e testa as três versões em todo push na `main` e em todo pull request.

## Capturas

O desenho é o mesmo nas três. As imagens foram feitas na versão React.

![Contador](react/docs/screenshots/contador.png)

![Relógio](react/docs/screenshots/relogio.png)

![Calculadora](react/docs/screenshots/calculadora.png)

![Trocar cor](react/docs/screenshots/trocar-cor.png)

![Lista de tarefas](react/docs/screenshots/tarefas.png)

![Página inicial no celular](react/docs/screenshots/inicio-mobile.png)
