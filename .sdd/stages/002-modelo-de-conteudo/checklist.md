# Checklist — Stage 002: modelo-de-conteudo

- **Evals:** E-001, E-002, E-003, E-004, E-005, E-006, E-007, E-008, E-009, E-010, E-011, E-012, E-013, E-014

> Registre aqui cada interação com o sistema real. Executado em 2026-11-26, Node v24.22.3 (fnm), npm 11.x, Windows 11.

---

## Scenario 1 — Dependências (E-001)

- **Executed:** 2026-11-26 / manual
- **Call / action:** `npm view zod|yaml|@mdx-js/mdx version`; `npm install zod@^4.6.7 yaml@^2.9.1 @mdx-js/mdx@^3.1.1`; `npm ls zod yaml @mdx-js/mdx`; busca de `gray-matter`, `next-mdx-remote`, `@next/mdx` em `package.json`
- **Expected:** versões do spec §4.1; só os 2 avisos de scripts de instalação que já existiam; nenhum dos três pacotes proibidos
- **Obtained:** `zod` 4.6.7, `yaml` 2.9.1, `@mdx-js/mdx` 3.1.1 (iguais às do spec), os três em `dependencies`; `npm install` avisa dos mesmos 2 pacotes de antes (`@parcel/watcher`, `@swc/core`) e nenhum foi aprovado; `package.json` não tem `gray-matter`, `next-mdx-remote` nem `@next/mdx`; o `zod` que já estava no lock como dependência transitiva de desenvolvimento passou a `dependencies`, como previsto. `npm audit` mostra 4 vulnerabilidades baixas, todas na cadeia do `markdownlint-cli2` (dependência de desenvolvimento que já existia).
- **Verdict:** pass

## Scenario 2 — Testes de conteúdo (E-002 a E-008)

- **Executed:** 2026-11-26 / `npm test`, e de novo dentro do `npm run verify`
- **Call / action:** `npm test` (5 arquivos novos `content-*.test.ts`)
- **Expected:** todos passam, inclusive os casos negativos, a "terceira pasta" e o conteúdo real
- **Obtained:** `Test Files 9 passed (9)`, `Tests 132 passed (132)` (os 4 arquivos da 001 mais os 5 novos). E-002: `content-schema` (19 defeitos do front matter e 8 do site rejeitados com o campo certo); E-003: `content-frontmatter` (CRLF, BOM, `no` como texto, 7 erros com o caminho); E-004: `content-shape`; `git diff --stat 358731e -- src/i18n` vazio; E-005: `content-load` (inclui `listProjectSlugs` sem `projects/`, arquivo solto, `.gitkeep`, nome inválido); E-006: `content-check` (todos os casos negativos); E-007: caso "acrescentar um projeto não exige mudança em código" (3 projetos, `checkContent` = `[]`); E-008: teste "conteúdo real é válido" e, na mão, `content/projects/` só com `.gitkeep`, `git ls-files -o -c --exclude-standard content` = `.gitkeep`, `pt-BR.json`, `en.json`, e 0 ocorrências de `"email"`, `"linkedin"` e `"aiStatement"` em `content/site/*.json`.
- **Verdict:** pass

## Scenario 3 — Prova no `next build` (E-009)

- **Executed:** 2026-11-26 / manual
- **Call / action:** criada a página temporária `src/app/[locale]/smoke-content/page.tsx` (chama `loadProject` e `loadSite` com `contentDir: "tests/fixtures/content-valid/content"` e renderiza o corpo com `evaluate`); `npm run build`; leitura dos dois HTML; pasta apagada; `npm run build` de novo; `git status --short`
- **Expected:** código 0; título de cada idioma nos dois HTML; nada de `smoke-content` no git
- **Obtained:** build com 9 páginas estáticas, incluindo `/pt/smoke-content` e `/en/smoke-content`; `out/pt/smoke-content/index.html` = `<h1>Projeto de Exemplo</h1><p>Desenvolvedor Full-Stack / Backend</p><h2>Contexto e problema</h2>` e `out/en/...` = `<h1>Example Project</h1><p>Full-Stack / Backend Developer</p><h2>Context and problem</h2>`, ambos com `<strong>`; o `contentDir` relativo funcionou sem precisar de `path.resolve`. Depois de apagar a pasta, o build refeito tem 7 páginas, `out/pt/smoke-content` não existe e `git status --short` não mostra `smoke-content`.
- **Verdict:** pass

## Scenario 4 — Documentação, ADR, escopo e dados sensíveis (E-010, E-011, E-012, E-014)

- **Executed:** 2026-11-26 / manual
- **Call / action:** `npm run lint:md`; `git diff --stat` do ADR-002; `git diff --stat 358731e -- src/app src/components src/i18n messages public next.config.ts` e os arquivos de configuração; `Select-String` de endereços de e-mail em `content`, `docs` e `tests/fixtures`
- **Expected:** lint ok; ADR só com acréscimo; nenhum arquivo fora do `Touches`; nenhum e-mail
- **Obtained:** `lint:md`: 0 problemas em 2 arquivos (`README.md` e `docs/modelo-de-conteudo.md`); o `docs/modelo-de-conteudo.md` traz os 7 pontos do spec §4.10 e o `README.md` ganhou uma linha com o link; o ADR-002 mudou só com 10 linhas acrescentadas ao fim (Amendment 2, que diz que o registro foi implementado e lista as escolhas locais); o diff contra `358731e` dos arquivos protegidos é vazio (só `README.md`, `package.json`, `package-lock.json` e arquivos novos mudaram, fora de `.sdd/`); nenhuma ocorrência de endereço de e-mail nos três diretórios.
- **Verdict:** pass

## Scenario 5 — `npm run verify` completo (E-013)

- **Executed:** 2026-11-26 / `node -v` e `npm run verify`
- **Call / action:** `node -v`; `npm run verify` (lint, lint:md, typecheck, test, build, test:build, test:e2e)
- **Expected:** v24.x; todas as etapas verdes
- **Obtained:** `node -v` = v24.22.3; lint 0 problemas (`--max-warnings 0`); lint:md 0 problemas; typecheck sem erro; 132 testes de unidade; build; 6 testes de `test:build`; 19 testes e2e. A execução de linha de base (antes de começar) tinha os mesmos 19 e2e verdes.
- **Verdict:** pass
