# Report — Stage 002: modelo-de-conteudo

- **Started:** 2026-11-26 · **Closed:** 2026-11-26
- **Spec:** `spec.md` · **Final status:** done, com divergências menores (§7)
- **Locked-by-audit:** round 2 · 2026-11-26 · fixed 1/2 · dismissed 0 (a rodada 1 achou 1 BLOCKER, 2 MAJOR e 9 MINOR; a rodada 2 achou mais 4 MINOR, todos corrigidos antes de travar). Nada que a auditoria deixou passar apareceu na implementação: o contrato da spec foi implementado sem precisar de emenda, e os dois pontos de §7 são de rotina.

---

## 1. What was delivered

O modelo de conteúdo do site, validado por teste. `content/projects/<slug>/{pt-BR,en}.mdx` tem front matter YAML plano (título e resumo traduzidos; áreas, tipo, `featured`, ordem, período, stack, links e capturas iguais nos dois idiomas) e corpo MDX; `content/site/{pt-BR,en}.json` tem os textos de Início, Sobre e Contato. `src/content/` carrega tudo por idioma com tipos (`zod`) e `checkContent` faz a validação cruzada: os dois idiomas existem e têm os mesmos campos, o corpo de um destaque tem exatamente 7 seções `##`, as capturas existem, a estrutura do `en.json` é igual à do `pt-BR.json` e as `evidence` apontam para projetos que existem. Adicionar um projeto é criar uma pasta com dois arquivos (provado por teste). O projeto de exemplo é fictício e mora em `tests/fixtures/`; `content/projects/` começa vazio e `content/site/` traz só fatos do briefing. Nenhuma página, componente, rota nem chave de `messages/` mudou.

## 2. Ground-truth verification

| Claimed artifact | How it was verified | OK? |
|------------------|---------------------|-----|
| 22 arquivos do spec §4.2 (`src/content/*.ts`, `content/**`, `docs/modelo-de-conteudo.md`, fixtures, 5 testes e o helper) | `test -f` em cada caminho, 2026-11-26: 22 de 22 existem | yes |
| `zod` 4.6.7, `yaml` 2.9.1 e `@mdx-js/mdx` 3.1.1 em `dependencies`; nenhum pacote proibido | `package.json`, `npm ls` e `git diff 358731e -- package.json` | yes |
| 132 testes de unidade, 6 de build e 19 e2e verdes em Node 24 | `npm run verify` completo em v24.22.3, 2026-11-26 | yes |
| O carregador funciona dentro do `next build` | página temporária `smoke-content`: build com 9 páginas, títulos dos dois idiomas e `<strong>` nos dois HTML; depois apagada e build refeito (7 páginas), sem rastro no git | yes |
| Escopo congelado | `git diff --stat 358731e` de `src/app`, `src/components`, `src/i18n`, `messages`, `public`, `next.config.ts` e configs de teste: vazio | yes |
| `docs/modelo-de-conteudo.md` e a linha do `README.md` | `npm run lint:md`: 0 problemas em 2 arquivos | yes |
| ADR-002, Amendment 2 | `git diff --stat`: 10 linhas acrescentadas ao fim, nenhuma removida | yes |
| Nenhum e-mail real em `content/`, `docs/` e `tests/fixtures/` | `Select-String` de endereços: 0 ocorrências; `"email"`, `"linkedin"` e `"aiStatement"` ausentes dos JSON reais | yes |

## 3. Artifacts created/changed

- `src/content/schema.ts` — `AREAS`, `PROJECT_TYPES`, `SECTION_COUNT`, `SLUG_PATTERN`, `PROJECT_INVARIANT_KEYS`, `projectFrontmatterSchema`, `siteSchema`, tipos `ProjectFrontmatter`, `Project`, `SiteContent`
- `src/content/frontmatter.ts` — `ContentError` (`file`, `details`), `formatZodIssues`, `splitFrontmatter`, `parseProjectFile`
- `src/content/load.ts` — `listProjectSlugs`, `loadProject`, `loadProjects`, `loadSite`, `ContentOptions`, `resolveContentDir`, `contentLabel`
- `src/content/shape.ts` — `diffShape`; `src/content/check.ts` — `checkContent`
- `content/site/{pt-BR,en}.json`, `content/projects/.gitkeep`
- `docs/modelo-de-conteudo.md` e uma linha em `README.md`
- `tests/unit/content-{schema,frontmatter,shape,load,check}.test.ts` e `tests/unit/helpers/content-tree.ts`
- `tests/fixtures/content-valid/` (2 projetos, `content/site`, 1 captura SVG), todos fictícios
- `package.json` e `package-lock.json` (`zod`, `yaml`, `@mdx-js/mdx`)
- `.sdd/decisions/ADR-002-*.md` (Amendment 2)

## 4. Acceptance criteria vs evidence

- [x] E-001 a E-014 — *evidence:* `checklist.md`, cenários 1 a 5

## 5. Local decisions made during implementation

- `ContentError` ganhou `details: string[]` (além de `file`), para o `checkContent` listar um problema por linha, cada um começando com o arquivo.
- Em `checkContent`, qualquer entrada que não seja `pt-BR.mdx` ou `en.mdx` dentro da pasta de um projeto (inclusive `.DS_Store`) é "sobra" e tira a pasta dos passos 3 a 5; o mesmo vale para `content/site/`.
- Nos testes, dois arquivos usam `eslint-disable @typescript-eslint/no-explicit-any` (com justificativa no topo), porque editam objetos de formato livre. É a única supressão de lint nova.
- O CRLF que o Python do Windows gravou em três arquivos foi trocado por LF (o `.gitattributes` já normalizaria no commit).

## 6. What this stage exposes to the future

- `loadProjects(locale)`, `loadProject(slug, locale)`, `listProjectSlugs()` e `loadSite(locale)`, async, lendo `content/` a partir de `process.cwd()` (ou de `{ contentDir }`). Falham rápido, com `ContentError`, se qualquer arquivo estiver quebrado.
- A renderização do corpo MDX fica para a etapa **projetos**: `evaluate(project.body, { ...runtime, baseUrl: import.meta.url })` de `@mdx-js/mdx` com `react/jsx-runtime`, num Server Component, caminho que o `next build` já provou. A N-ésima seção `##` é a N-ésima seção do estudo de caso.
- A etapa **paginas-base** pode estender `siteSchema`, os dois JSON e o teste (campo novo obrigatório nos dois idiomas). Fica a decidir lá: os 3 destaques do Início (sugestão: os 3 primeiros `featured` por `order`, capa em `screenshots[0]`), o conteúdo da Ficha (`home.facts` está vazio), `linkedin`, `email` e `aiStatement`.
- **conteudo-destaques** e **curriculo-e-github** só acrescentam `content/projects/<slug>/` e `public/projects/<slug>/`; o teste "conteúdo real é válido" passa a proteger cada projeto novo.
- Rótulos de área e de tipo para a tela (ex.: "Backend/dados") não estão no conteúdo; a etapa projetos os cria em `messages/`.

## 7. Divergences from the spec

- O helper `tests/unit/helpers/content-tree.ts` não estava no `Touches` (que listava só `tests/unit/content-*.test.ts` e `tests/fixtures/**`). Classe: intent (o resultado é o que a spec pede, só o caminho do arquivo de apoio não foi listado). Sem impacto.
- `load.ts` exporta também `resolveContentDir` e `contentLabel`, e `ContentError` tem `details`; o contrato do §4.4 pedia só o que ficou na lista principal. É acréscimo compatível.

## 8. Known debt

- Os avisos de scripts de instalação (`@parcel/watcher`, `@swc/core`) continuam sem aprovação, como na 001. `npm audit` mostra 4 vulnerabilidades baixas na cadeia do `markdownlint-cli2` (dependência de desenvolvimento, já existente).
- O plano de documentação do kit (`.sdd/documentation.json`) ainda não existe; só há `docs/modelo-de-conteudo.md`.
- As dívidas da 001 (CI do GitHub bloqueado, projeto da Vercel sem ligação ao Git e com Node 26.x, confirmação visual do dono) seguem na etapa seo-a11y-desempenho; esta etapa não mexeu nelas.
