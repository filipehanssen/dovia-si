# Dovia.si

Página pública de apresentação. Não é a plataforma.

- `dovia.si` recebe o conteúdo de `dist/` (depois de `npm run build`).
- `office.dovia.si` continua a ser a plataforma PHP que hoje está em dovia.filipehanssen.com.
- Não misturar com o repositório da plataforma. Não tocar em `private/` nem na base de dados.

O botão de pessoa aponta para https://office.dovia.si.
O correio da página é agente@dovia.si.

```bash
npm install
npm run build
```

Sobe a pasta `dist/` para o document root de dovia.si. É um site estático. Não precisa de PHP nem de Node no servidor.
