# Miniapps — Angular

Versão em Angular 22 dos cinco mini-apps (contador, relógio, calculadora, troca de cor e lista de tarefas). Os componentes são standalone, o app não usa Zone.js, e o visual segue a versão React. Tailwind CSS 4 entra pelo PostCSS. Os testes rodam no Vitest.

Os comandos rodam aqui dentro, em `angular/`.

```bash
npm install
npm run dev
```

```bash
npm test
npm run build
```

`npm test` roda a suíte uma vez. `npm run build` gera `dist/angular/browser`. O arquivo `vercel.json` reescreve qualquer caminho para `index.html`, então um refresh em `/relogio` continua no relógio.

Requisito: Node.js 22.22 ou mais recente. O panorama das três versões está no README da raiz do repositório.
