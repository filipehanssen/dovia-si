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

## Conversa com o Dovia (modo vendedor)

Botão flutuante e janela de conversa (`src/components/conversa.tsx`). Os botões «Converse com o Dovia» também a abrem; o `mailto:` fica como alternativa.

Servidor: `public/api/conversa.php` (vai para `dist/api/`), PHP sem base de dados.
- Só `POST` com origem `dovia.si`, JSON, até 10 mensagens de histórico, 800 caracteres por mensagem, 6000 no total.
- Modelo `grok-4.20-0309-non-reasoning`, `max_tokens` 450, temperatura 0,3. Instruções em `public/api/_sistema.php` (bloqueado ao acesso direto).
- Limites: 20 mensagens/hora e 60/dia por visitante, 500 pedidos/dia no total.
- Não guarda conversas. Só contadores com um hash diário do IP (com sal), sem o IP, apagados ao fim de 2 dias.

Antes de publicar, criar FORA do `public_html` de dovia.si (pasta só deste site, nunca a `private/` da plataforma):

```
/home/u606928148/domains/dovia.si/private/            (700)
/home/u606928148/domains/dovia.si/private/dovia-si-config.php   (600)
<?php return ['xai_api_key' => '…', 'modelo' => 'grok-4.20-0309-non-reasoning'];
```

A pasta `private/conversa/` (contadores) é criada sozinha. Sem o ficheiro de configuração, a conversa responde «indisponível» e aponta para agente@dovia.si.

`public/.htaccess`: www.dovia.si → dovia.si (301), exceto `.well-known`.
