# Revisão editorial e página Quem é a Dovia

Base: `main`, commit `2f094136672fa237e682d37a77af97257029794a`.

## Homepage

Acrescenta uma secção breve, entre o método e o convite final, com as competências complementares dos fundadores e ligação para `/quem-somos`. Não inclui fotografias. As nove secções originais mantêm o seu conteúdo integral. A navegação por etapas inclui a nova secção.

## Soluções

Apresenta primeiro seis soluções: palestras, cursos e formações, oficinas, mapa de oportunidades, projeto piloto e implementação. Os cartões apresentam a finalidade e uma descrição curta; os detalhes ficam em elementos `details` acessíveis. A reflexão é a última secção. Os botões de contacto utilizam `abrirConversa` através do comportamento existente de `.dv-contact`. A rotação de perguntas continua a utilizar `mountSolucoes`, sem alterações.

## Quem é a Dovia

Nova página `/quem-somos`, com origem, competências, perfis equivalentes, complementaridade, filosofia e assinatura institucional. Fotografias apenas nesta página, preenchendo os cartões sem alterar os originais. Utiliza `CasaDovia`, `mountDovia`, `Logo`, `Campo` e `Conversa` existentes. Não importa os scripts funcionais da prévia anterior.

A entrada `quem-somos.html` tem title, description, canonical, Open Graph e Twitter próprios. Está registada em `vite.config.ts`, em `src/main.tsx` e numa regra específica de `public/.htaccess`. Não existe regra de fallback global para caminhos desconhecidos.

## Verificação

- `npm run build`: passou sem erros; gera as três entradas HTML.
- `git diff --check`: passou.
- Comparação das nove secções originais da homepage: conteúdo preservado.
- IDs únicos e âncoras internas válidas nas três páginas.
- Prévia da compilação de produção: navegação homepage → Quem Somos; expansão de cartões; mudança de perguntas; abertura e fecho da conversa; alternância de tema; comparador de economia da homepage.
- Inspeção visual em desktop e a 390 px. As três páginas não apresentam overflow horizontal a 390 px; fotografias carregadas.
- Caminho desconhecido na prévia estática devolve HTTP 404. A prévia reproduz as duas regras de URL; a confirmação final em Apache/Hostinger pertence à integração, não foi efetuado deploy.
- As novas folhas de estilo usam preto, branco e verde institucional, com transparências e os tons oficiais dos botões. Tons de texto pequenos privilegiam branco/preto; botões mantêm o gradiente oficial. Movimento reduzido respeitado por CSS.
- Não foi enviada uma mensagem à API durante os testes. A abertura da interface foi verificada; o backend permanece intacto.

## Preservação técnica

Sem alterações em `public/api`, `_sistema.php`, configurações, chaves, componentes do agente, fundo de pontos, `CasaDovia`, `landing.js` ou `solucoes.js`. Sem alterações ao lockfile ou às dependências. Sem publicação e sem push para `main`.

## Fotografias

- Filipe Hanssen: ficheiro fornecido pelo próprio, 231 × 231 px; uma fonte de maior resolução melhorará a nitidez em ecrãs grandes.
- Felipe Costa: fotografia do site oficial https://www.vendedorsamurai.com.br/sobre, utilizada na prévia aprovada; confirmar autorização/crédito antes da publicação.
