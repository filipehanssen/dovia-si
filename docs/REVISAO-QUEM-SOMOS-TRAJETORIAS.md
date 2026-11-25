# Quem é a Dovia — evolução das trajetórias

Base: main em 76649be. Ramo: codex/quem-somos-trajetorias-20261125.

## Mantido

Estrutura React/Vite, rota /quem-somos, metadados, navegação, fotografias e enquadramentos, logotipo oficial, temas, fundo de pontos, agente, secções de complementaridade, filosofia e encerramento. Homepage e Soluções sem alterações. Nenhuma alteração às APIs, servidor ou office. Nenhum deploy.

## Alterado

A secção institucional apresenta integralmente o texto aprovado «Experiência que se complementa», seguida diretamente dos perfis. A narrativa cronológica foi retirada. Biografias mais concisas; WebAula destacada na introdução de Filipe, música apenas como experiência complementar.

## Acrescentado

Galerias independentes por fundador, com quatro marcas visíveis e expansão nativa para as restantes. 13 ficheiros de logótipos em 14 posições (SEBRAE partilhado), mais quatro nomes em texto. Imagens locais, proporções preservadas, sem filtros de cor; painéis brancos nos dois temas para conservar a identidade das marcas. Composição tipográfica objetiva e respeito por movimento reduzido.

A atribuição é explícita: experiência anterior dos fundadores, não clientes da Dovia. No perfil de Filipe, projetos através da WebAula; no de Felipe, organizações apresentadas no seu website profissional.

## Fontes e pendências editoriais

Ver `trajetorias-fontes.json` para origem e URL de cada ficheiro. As oito organizações de Felipe foram confirmadas nas páginas do seu website. As relações de Filipe com organizações provêm do briefing do próprio fundador; os sites consultados confirmam os ficheiros das marcas, não a participação nos projetos.

- Estácio: download oficial excedeu o tempo de resposta; nome em texto.
- UniBH: versão encontrada de 2018; confirmar a época do projeto.
- Unigranrio: identidade atual Afya; confirmar versão histórica.
- Banco Mercantil do Brasil: confirmar ficheiro histórico adequado.
- Confirmar períodos dos trabalhos WebAula para validar a correspondência temporal de todas as marcas, incluindo TAM, Itaú, Vivo, Vale e COB. Não há datas inventadas na página.
- TAM, Itaú e Vivo provêm do Wikimedia Commons; restantes imagens dos sites oficiais ou do site profissional de Felipe. Orthopride convertido de JPG para PNG, sem alteração visual. As marcas conservam os seus direitos; a presença no site-fonte não constitui licença ou endosso da Dovia.

## Validação

- `npm run build`: passou (Vite 8.3.8).
- `git diff --check`: passou.
- Prévia verificada em 1280×720, 390×844 e 320×740; sem overflow horizontal nas duas larguras móveis.
- Temas claro/escuro, expansão das galerias e carregamento das 14 imagens verificados no navegador.
- Seletores novos limitados a `.qs-page`; animações novas apenas com `prefers-reduced-motion: no-preference`; regra existente de redução de movimento preservada.
- `tsc --noEmit` assinala TS2307 em `vite.config.ts` (`node:url`): configuração/dependências de tipos Node já presentes na base e não alteradas neste PR. O build obrigatório passa.
- Não foram enviados pedidos ao agente nem testadas APIs externas: os respetivos componentes permanecem inalterados.

## Revisão e integração pelo Grok Bot

Rever texto institucional, marcas e pendências; testar na infraestrutura de staging. Integrar apenas após aprovação. O PR contém fontes e imagens, não o diretório `dist`; executar `npm ci` e `npm run build` no fluxo habitual. As regras de URL e metadados existentes não precisam de alteração.

Ficheiros: `src/proposta-v2/QuemSomosDovia.tsx`, `src/proposta-v2/quem-somos.html`, `src/proposta-v2/trajetorias.css`, `public/assets/trajetorias/*`, este documento e `docs/trajetorias-fontes.json`.
