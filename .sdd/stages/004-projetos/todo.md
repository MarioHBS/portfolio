# TODO — Stage 004: projetos

> Espelha `spec.md`. Marque os itens à medida que avança. **Sem ação externa** (constitution §8): não fazer deploy, push nem mudar a Vercel. Commits só em grupos lógicos na branch `etapa-004-projetos`, nunca em `main` nem em `develop`. Rode tudo em Node 24 (`fnm use 24`; confira com `node -v`) e pelos scripts do `package.json`.

## Prerequisites

- [x] Spec está `Status: locked`
- [x] Dependências de outras etapas satisfeitas (001, 002 e 003 `done`; `npm run verify` verde antes de começar; `.env.local` com `SITE_CONSERVATIVE_MODE=false`)
- [x] Node 24 ativo, na branch `etapa-004-projetos`, `git status --short` limpo fora de `.sdd/` (o `AGENTS.md` não rastreado já existia)

## Tasks

- [x] 1. Funções puras de conteúdo: `src/content/{taxonomy,sections,href,links,period}.ts` (a `taxonomy.ts` recebe `AREAS` e `PROJECT_TYPES` e `schema.ts` as reexporta), `MDX_COMPONENTS` e `SVG_ELEMENTS` em `schema.ts` e `src/components/ProjectsExplorer/filter.ts` (spec §4.3, §4.4) — *verified by:* `npm run typecheck`; E-001 e E-002 fecham na tarefa 3
- [x] 2. Regras novas de `checkBody` em `src/content/check.ts` (spec §4.4, regras 1 a 12: imagem, lista positiva de elementos, `Diagram`, definições de link, formato e alvo dos links, com a segunda passada sobre todos os projetos, atributos, expressões, `import`/`export` em qualquer profundidade, títulos só na raiz, conteúdo do diagrama e lista positiva de nós) — *verified by:* `npm run typecheck`; E-004 fecha na tarefa 3
- [x] 3. Fixture enriquecida (spec §4.9) e testes de unidade: novos `content-{sections,href,links,period}.test.ts` e `projects-filter.test.ts`, ajustes e casos novos em `content-{check,load,schema}.test.ts` (inclusive o `startsWith("## Contexto…")` de `content-load.test.ts` e o caso de `taxonomy`) — *verified by:* `npm test` verde (E-001 a E-005)
- [x] 4. Mensagens: chaves novas e remoção de `Projects.status` em `messages/{pt-BR,en}.json` (§4.7) — *verified by:* `npm test` (`messages-parity`)
- [x] 5. Componentes: `ProjectsExplorer`, `ProjectRow`, `ProjectLinks`, `ProjectGallery`, `Diagram`, `Mdx/{MdxContent,components}` (§4.3), CSS só com tokens — *verified by:* `npm run lint` e `npm run typecheck`; `projects-filter.test.ts` verde (E-003, E-006)
- [x] 6. Páginas: lista `src/app/[locale]/projetos/page.tsx` e estudo de caso `[slug]/page.tsx` com `dynamicParams = false`, `generateStaticParams` com a sentinela `_vazio`, `generateMetadata` (§4.5, §4.6). Medir antes (e registrar na tabela "To measure" da spec): a hidratação do `ProjectsExplorer` com o `ProjectCard` assíncrono como `node` e a tabela a 360 px no `npm run dev` sobre a fixture (`SITE_CONTENT_DIR=tests/fixtures/content-valid/content`); se algo falhar, parar e relatar — *verified by:* `npm run build` (conteúdo real, código 0) e `npm run build:variants`; E-007
- [x] 7. `tests/build/projects.test.ts` e o ajuste do caso de URL externa em `tests/build/output.test.ts` (§4.9) — *verified by:* `npm run build && npm run build:variants && npm run test:build` (E-007 a E-010)
- [x] 8. e2e: `tests/e2e/projects.spec.ts` e os blocos novos de `variants/fixture.spec.ts` e `variants/fixture-conservative.spec.ts` (§4.9) — *verified by:* `npm run test:e2e` (E-011 a E-016)
- [x] 9. Documentação: `docs/modelo-de-conteudo.md` e `README.md` (§4.10) — *verified by:* `npm run lint:md` (E-017)
- [x] 10. Revisão visual: capturas da lista e do estudo de caso da fixture e do estado vazio real (pt-BR; claro e escuro; 360 e 1280 px), leitura pelo executor e ajustes de CSS se algo estiver cortado ou sobreposto — *verified by:* E-019
- [x] 11. Escopo e segurança (E-018): `grep` de `"use client"` e de `dangerouslySetInnerHTML`, `git diff` de `package.json`, `not-found.tsx`, `(root)` e do esquema — *verified by:* `checklist.md`
- [x] 12. Preencher `checklist.md` com a evidência de cada cenário, incluindo E-021 (`verify`) — *verified by:* `checklist.md`

## Final check (before closing)

- [ ] All evaluations in `evals.md` resolved, with evidence
- [x] Ground truth confirmed (os arquivos do spec §4.1 existem no disco; `out/`, `out-fixture/` e `out-fixture-conservative/` foram gerados por esta execução)
- [x] `npm run verify` verde numa única execução, em Node 24 (E-021)
- [x] Nothing delivered by earlier stages was broken (testes da 001, 002 e 003 passando)
- [ ] ADR-002 com o Amendment 4; `.sdd/backlog.md` sem a seção `## projetos`, com a tarefa da sentinela em `seo-a11y-desempenho` (já feita) e a tarefa de reescrever os testes do estado vazio em `conteudo-destaques`; `sddkit doctor` sem novos avisos (E-020)
