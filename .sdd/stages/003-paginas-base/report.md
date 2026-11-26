# Report — Stage 003: paginas-base

- **Started:** 2026-11-26 · **Closed:** 2026-11-26
- **Spec:** `spec.md` (com a Emenda 1) · **Final status:** done, com divergências menores (§7)
- **Locked-by-audit:** round 4 · 2026-11-26 · fixed 2/4 · dismissed 0. A auditoria rodou 4 rodadas (2 BLOCKER, 4 MAJOR e 17 MINOR no total, todos corrigidos). O que ela deixou passar e só a implementação mostrou: o `distDir` e o `spawnSync` funcionaram de primeira, mas o dono trouxe, na hora de liberar a implementação, o LinkedIn e o e-mail públicos, o que obrigou a Emenda 1 (cinco critérios supunham a ausência desses dados); e dois testes de apoio escritos no meu primeiro rascunho traziam o endereço completo do dono, contra o que a Emenda pedia (corrigido antes de fechar).

---

## 1. What was delivered

As páginas base do site sobre o modelo de conteúdo, nos dois idiomas e nos dois modos. O `Header` ganhou Projetos, Sobre e Contato (o da página atual com `aria-current="page"`), e há rodapé em todas as páginas. O Início tem a faixa azul com nome, título, posicionamento, botões GitHub e LinkedIn, a Ficha resumida (6 itens) e a disponibilidade, e uma seção de até 3 projetos em destaque que **só aparece quando há projeto em destaque** (hoje não há, então some). Sobre mostra o resumo, o método com a frase sobre IA, e (quando houver conteúdo) a linha do tempo e a stack por evidência. Contato mostra a disponibilidade, o GitHub, o LinkedIn e o e-mail ofuscado (decodificado só no navegador; sem JavaScript aparece um aviso e nenhum `mailto:`).

O **modo conservador da D-012** está implementado: `SITE_CONSERVATIVE_MODE=true`, lido no build, omite a frase sobre IA e os projetos com `hideWhenConservative: true` (inclusive nas evidências da stack). O padrão é desligado. O `.env.local` do dono (ignorado pelo git) tem `false`, o `.env.example` é versionado, e o teste local com `npm run dev` foi feito nos dois valores.

Como o conteúdo real ainda não tem projetos, dois **builds de variante** (`npm run build:variants`) exportam o site com a fixture, em `out-fixture/` (normal) e `out-fixture-conservative/`, e os testes de build e o e2e (três servidores) provam cartões, evidências, e-mail e o modo conservador sobre elas.

## 2. Ground-truth verification

| Claimed artifact | How it was verified | OK? |
|------------------|---------------------|-----|
| Componentes, páginas, `src/content/{mode,highlights,email}.ts`, `scripts/build-variant.mjs`, testes novos | `git ls-files` e leitura em 2026-11-26; commits `e3448dd`, `2b7db12`, `13b4e29` | yes |
| `npm run verify` verde em Node 24 | execução completa em v24.22.3 (código 0, cerca de 86 s): 168 testes de unidade, 16 de build, 51 e2e; depois, `lint`, `typecheck`, `test:build` e `pages.spec.ts` reexecutados | yes |
| Os três builds exportam sem erro | `npm run build` e `npm run build:variants`; `ls` de `out/`, `out-fixture/` e `out-fixture-conservative/` | yes |
| Modo conservador no `dev` | `curl` de `/pt/sobre/` com `false` (traz a frase) e com `true` (não traz); `.env.local` devolvido a `false` | yes |
| O endereço do dono não aparece em claro | `grep -rIl` do endereço completo em `content src messages docs tests out out-fixture out-fixture-conservative README.md .env.example`: 0 arquivos; só existe dividido em `content/site/*.json` | yes |
| Escopo: 404, raiz e placeholder de Projetos intocados; nenhuma dependência nova | `git diff --stat af82a4c` desses caminhos: vazio; `package.json` só ganhou o script `build:variants` e o `verify` novo | yes |
| Layout nos dois temas e em 360 e 1280 px | capturas do Playwright lidas pelo executor | yes |
| Nenhuma ação externa | nada de Vercel, deploy nem push; `git ls-files '.env*'` = `.env.example` | yes |

## 3. Artifacts created/changed

- `src/content/mode.ts` (`isConservativeMode`), `highlights.ts` (`pickHighlights`, `HIGHLIGHT_COUNT`), `email.ts` (`encodeEmail`, `decodeEmail`); `schema.ts` (`hideWhenConservative`, `contact.email` em ASCII) e `load.ts` (`conservative`, `SITE_CONTENT_DIR`, filtros)
- `src/components/{ExternalLink,NavLinks,Footer,EmailLink,ProjectCard}/*` e `Header`
- `src/app/[locale]/{page,sobre/page,contato/page}.tsx` (+ CSS Modules) e `layout.tsx` (rodapé e template de título); `next.config.ts` (`images.unoptimized`, `distDir` opcional)
- `messages/{pt-BR,en}.json` (chaves novas; `Home.title`, `Home.role` e `Home.status` removidas); `content/site/{pt-BR,en}.json` (Ficha, `aiStatement`, `linkedin` e `email`)
- `scripts/build-variant.mjs`, scripts `build:variants` e `verify`, `playwright.config.ts` (3 servidores, erro claro se faltar saída), `.github/workflows/ci.yml`, `.gitignore`, `eslint.config.mjs`, `tsconfig.json`
- Testes: `tests/unit/content-{mode,email,highlights}.test.ts` (novos) e `content-{load,schema,check}.test.ts` (ajustados); `tests/build/pages.test.ts` (novo) e `output.test.ts` (caso de URL externa ajustado); `tests/e2e/pages.spec.ts` e `tests/e2e/variants/{fixture,fixture-conservative}.spec.ts`; fixture com `exemplo-ia`
- `docs/modelo-de-conteudo.md` (seções "Modo conservador" e "Builds de variante"), `README.md`, `.env.example`, `.env.local` (ignorado)

## 4. Acceptance criteria vs evidence

- [x] E-001 a E-022 — *evidence:* `checklist.md`, cenários 1 a 6 (E-006, E-008, E-011, E-012 e E-021 já com os textos da Emenda 1)

## 5. Local decisions made during implementation

- Nome da variável: `SITE_CONSERVATIVE_MODE`. `isConservativeMode` aceita `true` com `trim` e qualquer caixa (`True`, ` TRUE `); qualquer outro valor desliga.
- O link do cartão e as evidências usam `/projetos/<slug>/`, rota que a etapa projetos ainda vai criar; por isso a seção de destaques fica oculta sem projeto.
- Os testes de build e e2e montam o endereço do dono a partir de `content/site/pt-BR.json` (`user` + `@` + `domain`), para o endereço completo não ficar escrito em nenhum arquivo do repositório.
- O `loadSite` em modo conservador relê todos os projetos só para descobrir os slugs ocultos; só acontece nesse modo.
- Item de evidência sem nenhum projeto visível aparece só com o nome (não some).

## 6. What this stage exposes to the future

- `loadProjects(locale)` é a **única** fonte de slugs para páginas e listas (nunca `listProjectSlugs`): a etapa **projetos** deve gerar `generateStaticParams` e a lista a partir dele, e **criar a rota `/[locale]/projetos/<slug>/` antes de qualquer projeto real entrar** (os cartões e as evidências já apontam para ela).
- `ProjectCard` está pronto para a lista de projetos. `ExternalLink` é o único jeito de linkar para fora. `NavLinks` e `Footer` já tratam a navegação principal.
- As etapas **curriculo-e-github** e **conteudo-destaques** devem marcar o sddkit (e o que destaca IA) com `hideWhenConservative: true` (já no backlog); as capturas continuam acessíveis por URL no modo conservador.
- Para o e2e rodar, precisam existir `out/`, `out-fixture/` e `out-fixture-conservative/` (`npm run build && npm run build:variants`); sem elas o Playwright falha com mensagem clara.
- A etapa **curriculo-e-github** acrescenta o botão "Baixar currículo" ao Início; **seo-a11y-desempenho** cuida de metadados, `sitemap`, cabeçalhos e Lighthouse.

## 7. Divergences from the spec

1. **Emenda 1 (Origin: mudanca-do-cliente).** O dono informou o LinkedIn e o e-mail públicos ao liberar a implementação; a spec travada previa Contato sem e-mail. A emenda está no fim da spec, ajustou E-006, E-008, E-011, E-012 e E-021, e resolveu a Q-009. Não houve nova rodada de auditoria (mecanismo igual; só dado novo). Classe: intent.
2. **`AGENTS.md` não rastreado** na raiz, criado pelo `next dev` (não pela spec). Não foi commitado nem apagado; o dono decide se o mantém.
3. A spec previa `tests/e2e/variants/*` e `tests/build/pages.test.ts` como arquivos novos; foram também ajustados o `eslint.config.mjs` e o `tsconfig.json`, o que já estava em §4.10 e em `Touches`. Sem divergência de fato.

## 8. Known debt

- A seção de destaques, os links dos cartões e as evidências de Sobre só têm prova sobre a fixture (variantes); ganham prova real quando a etapa projetos criar a rota e a conteudo-destaques trouxer projetos.
- A Ficha e a frase sobre IA são rascunho do briefing; o dono ainda deve revisar o texto. O modo conservador existe justamente para o caso de ele não querer a frase.
- O botão de currículo, a linha do tempo (Q-005) e a stack por evidência ficam para as etapas seguintes.
- Os `npm install` continuam avisando de `@parcel/watcher` e `@swc/core` (sem aprovação, como na 001), e o `npm audit` segue com 4 vulnerabilidades baixas na cadeia do `markdownlint-cli2`.
- O `verify` leva cerca de 86 s (três builds); se ficar lento demais no CI, reduzir os testes e2e, não os builds.
