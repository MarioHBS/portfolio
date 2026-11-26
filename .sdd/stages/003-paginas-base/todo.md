# TODO — Stage 003: paginas-base

> Espelha `spec.md`. Marque os itens à medida que avança. **Sem ação externa** (constitution §8): não definir variável na Vercel, não fazer deploy nem push. Commits só em grupos lógicos na branch `etapa-003-paginas-base`. Rode tudo em Node 24 (`fnm use 24`; confira com `node -v`) e pelos scripts do `package.json`.

## Prerequisites

- [x] Spec está `Status: locked`
- [x] Dependências de outras etapas satisfeitas (001 e 002 `done`; `npm run verify` verde antes de começar; `.env.local` existe com `SITE_CONSERVATIVE_MODE=false`)
- [x] Node 24 ativo, na branch `etapa-003-paginas-base`, `git status --short` limpo fora de `.sdd/`

## Tasks

- [x] 1. Modo conservador no código: `src/content/mode.ts`, `highlights.ts`, `email.ts`; em `schema.ts` o campo `hideWhenConservative` (também em `PROJECT_INVARIANT_KEYS`) e o formato de `contact.email`; em `load.ts` as opções `conservative` e `SITE_CONTENT_DIR` e o filtro de `loadProjects` e `loadSite` (spec §4.3 e §4.4) — *verified by:* `npm run typecheck`; E-001 a E-005 fecham na tarefa 4
- [x] 2. Conteúdo real e mensagens: Ficha e `aiStatement` em `content/site/{pt-BR,en}.json` (§4.9), chaves novas e remoção dos placeholders em `messages/{pt-BR,en}.json` (§4.8) — *verified by:* arquivos criados; E-006 fecha na tarefa 4 e E-016 na tarefa 6
- [x] 3. Fixture: projeto `exemplo-ia`, `exemplo-secundario` com `order: 3`, grupo `dados-ia` em `about.stack` (spec §4.11) — *verified by:* `npm test` (ajustes da tarefa 4)
- [x] 4. Testes de unidade: novos `content-{mode,email,highlights}.test.ts` e ajustes de `content-{load,schema,check}.test.ts` (spec §4.11) — *verified by:* `npm test` verde (E-001 a E-006)
- [x] 5. Antes de escrever os componentes: medir, numa cópia descartável do site fora do repositório, as premissas "a medir antes de implementar" do §6 (`next/image` com `unoptimized` e SVG, `spawnSync` do Next num `.mjs` no Windows, três `webServer` do Playwright); o `distDir` já foi verificado no protótipo e é conferido no build real da tarefa 7. Se algo falhar, parar e relatar. Depois, componentes `ExternalLink`, `NavLinks`, `Footer`, `EmailLink`, `ProjectCard`, e o `Header` com os três links (§4.5) — *verified by:* `npm run lint` e `npm run typecheck`
- [x] 6. Páginas Início, Sobre e Contato, `layout` com `Footer` e template de título, `next.config.ts` (`images.unoptimized`, `distDir`) e CSS só com tokens (§4.6, §4.7) — *verified by:* `npm run build` com código 0; `npm test` (`css-tokens-only`, `tokens-contrast`, `messages-parity`) e `npm run lint` (E-016)
- [x] 7. `scripts/build-variant.mjs`, scripts `build:variants` e `verify`, ignores (`.gitignore`, `eslint.config.mjs`, `tsconfig.json`) e `ci.yml` (§4.10) — *verified by:* E-007
- [x] 8. `tests/build/pages.test.ts` e o ajuste do caso de URL externa em `tests/build/output.test.ts` (§4.11) — *verified by:* `npm run build && npm run build:variants && npm run test:build` (E-008, E-009)
- [x] 9. `playwright.config.ts` com os três servidores e o erro claro se faltar uma saída, e os specs `tests/e2e/pages.spec.ts` e `tests/e2e/variants/*` (§4.10, §4.11) — *verified by:* `npm run test:e2e` (E-010 a E-015)
- [x] 10. Documentação: `docs/modelo-de-conteudo.md`, `README.md`, conferir `.env.example` (§4.12) — *verified by:* `npm run lint:md` (E-018)
- [x] 11. Revisão visual: capturas de Início, Sobre e Contato (pt-BR; claro e escuro; 360 e 1280 px) e ajustes de CSS se algo estiver cortado ou sobreposto — *verified by:* E-020
- [x] 12. Teste local do modo (E-019): `npm run dev` com `false` e com `true` em `.env.local`, e devolver `false` — *verified by:* E-019; registrar no `checklist.md`
- [x] 13. Preencher `checklist.md` com a evidência de cada cenário, incluindo E-017 (`grep`), E-021 (escopo e segurança) e E-022 (`verify`) — *verified by:* `checklist.md`

## Final check (before closing)

- [x] All evaluations in `evals.md` resolved, with evidence
- [x] Ground truth confirmed (arquivos do spec §4.1 existem no disco; `out/`, `out-fixture/` e `out-fixture-conservative/` foram gerados por esta execução)
- [x] `npm run verify` verde numa única execução, em Node 24 (E-022)
- [x] Nothing delivered by earlier stages was broken (testes da 001 e da 002 passando)
- [x] ADR-007 `implementada` com `implemented_in`, ADR-002 com Amendment 3, e `sddkit doctor` sem novos avisos causados por esta etapa
