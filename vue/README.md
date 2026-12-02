# Miniapps — Vue

Versão em Vue 3 dos cinco mini-apps (contador, relógio, calculadora, troca de cor e lista de tarefas). O texto, as rotas e o visual são os mesmos da versão React. Esta pasta usa Vite, TypeScript, Vue Router, Tailwind CSS 4 e Vitest.

Os comandos rodam aqui dentro, em `vue/`.

```bash
npm install
npm run dev
```

```bash
npm test
npm run build
```

`npm test` roda a suíte uma vez. `npm run build` checa os tipos e gera a pasta `dist`. O arquivo `vercel.json` reescreve qualquer caminho para `index.html`, então um refresh em `/relogio` continua no relógio.

Requisito: Node.js 22.18 ou mais recente. O panorama das três versões está no README da raiz do repositório.
