# TODO — Stage 002: modelo-de-conteudo

> Espelha `spec.md`. Marque os itens à medida que avança. Sem ação externa (constitution §8). Commits só quando o dono pedir, na branch `etapa-002-modelo-de-conteudo`. Rode tudo em Node 24 (`fnm use 24`; confira com `node -v`) e pelos scripts do `package.json`.

## Prerequisites

- [x] Spec está `Status: locked`
- [x] Dependências de outras etapas satisfeitas (001 `done`; `src/i18n/routing.ts` exporta `Locale` e `MESSAGES_FILE`; `npm run verify` verde antes de começar)
- [x] Node 24 ativo (`node -v` = v24.x), na branch `etapa-002-modelo-de-conteudo`, e `git status --short` sem mudança fora de `.sdd/` (a spec e o backlog podem estar não commitados)
- [x] Versões do spec §4.1 conferidas com `npm view` e diferenças anotadas

## Tasks

- [x] 1. Instalar `zod`, `yaml` e `@mdx-js/mdx` (`npm install`), sem aprovar scripts de instalação — *verified by:* E-001
- [x] 2. `src/content/schema.ts`: `AREAS`, `PROJECT_TYPES`, `SECTION_COUNT`, `projectFrontmatterSchema` (com a regra de `featured`), `siteSchema`, tipos `ProjectFrontmatter`, `SiteContent`, `Project` — *verified by:* `npm run typecheck`; E-002 fecha na tarefa 8
- [x] 3. `src/content/frontmatter.ts`: `ContentError`, `splitFrontmatter`, `parseProjectFile` — *verified by:* E-003 fecha na tarefa 8
- [x] 4. `src/content/shape.ts` (`diffShape`) — *verified by:* E-004 fecha na tarefa 8
- [x] 5. `src/content/load.ts`: `listProjectSlugs`, `loadProject`, `loadProjects`, `loadSite` — *verified by:* E-005 fecha na tarefa 8
- [x] 6. `src/content/check.ts`: `checkContent` com as 6 verificações do spec §4.5 — *verified by:* E-006 e E-007 fecham na tarefa 8
- [x] 7. Fixtures em `tests/fixtures/content-valid/` (spec §4.8) e conteúdo real: `content/site/pt-BR.json`, `content/site/en.json` (tabela do §4.7) e `content/projects/.gitkeep` — *verified by:* E-008, E-014 fecham na tarefa 8
- [x] 8. Testes `tests/unit/content-{schema,frontmatter,shape,load,check}.test.ts` (spec §4.9), incluindo o teste de conteúdo real e o de "terceira pasta" — *verified by:* `npm test` verde (E-002 a E-008)
- [x] 9. `npm run lint` e `npm run typecheck` verdes com `src/content/**` e os testes novos — *verified by:* 0 erros e 0 avisos (a regra `react/jsx-no-literals` não se aplica a `.ts`)
- [x] 10. `docs/modelo-de-conteudo.md` e a linha no `README.md` — *verified by:* `npm run lint:md` (E-010)
- [x] 11. Amendment 2 do ADR-002 (spec §4.11), sem tocar o corpo original — *verified by:* E-011
- [x] 12. Prova no `next build` (spec §4.12): página temporária `smoke-content`, `npm run build`, conferir os dois HTML, apagar a pasta, refazer o build — *verified by:* E-009; registrar no `checklist.md`. Se o `contentDir` relativo falhar no build, usar `path.resolve(process.cwd(), ...)`, e se ainda falhar, parar e relatar (premissa do §4 refutada)
- [x] 13. Preencher `checklist.md` com a evidência de cada cenário

## Final check (before closing)

- [x] All evaluations in `evals.md` resolved, with evidence
- [x] Ground truth confirmed (arquivos do spec §4.2 existem no disco; `git status --short` sem `smoke-content`)
- [x] `npm run verify` verde numa única execução, em Node 24 (E-013)
- [x] Nothing delivered by earlier stages was broken (testes da 001 passando; `src/i18n/keys.ts` intacto)
- [x] `sddkit doctor` sem novos avisos causados por esta etapa
