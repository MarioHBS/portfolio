# Audit — Stage 002: modelo-de-conteudo

## Round 1 — 2026-11-26

- **Mode:** full
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 1 · MAJOR 2 · MINOR 9

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-01 | BLOCKER | 11 | spec.md Touches, §3, §4.12; evals E-012 | fixed | `src/app/[locale]/smoke-content/**` entrou em `Touches` como temporário; §3 e E-012 dizem "no resultado final" |
| F-02 | MAJOR | 3 | spec.md §4.4, §4.5 | fixed | base do `file` fixada: relativo ao pai de `contentDir`, começando por `content/` |
| F-03 | MAJOR | 3 | spec.md §4.3, §4.9 | fixed | todos os objetos aninhados são `z.strictObject`; casos negativos em `links`, `screenshots[]`, `contact` e `timeline` |
| F-04 | MINOR | 3 | spec.md §4.5 | fixed | pasta que falha nos passos 1 ou 2 não entra nos passos 3 a 5 |
| F-05 | MINOR | 3 | spec.md §4.4, §4.5 | fixed | `listProjectSlugs` devolve `[]` sem a pasta e ignora inválidos; qualquer entrada extra na pasta do projeto é sobra |
| F-06 | MINOR | 2 | evals E-008, E-014 | fixed | evidência por `ls -a`, `git ls-files -o -c` e `grep` de `email`/`linkedin`/`aiStatement` |
| F-07 | MINOR | 13 | todo.md Prerequisites | fixed | pré-requisito vira "sem mudança fora de `.sdd/`"; E-012 aceita novo hash |
| F-08 | MINOR | 11 | spec.md §4.11, evals E-011 | fixed | Amendment 2 diz que deixou de estar "não implementado"; `status` e `implemented_in` permitidos |
| F-09 | MINOR | 1 | spec.md §6 | fixed | herança registrada: 3 primeiros `featured` por `order`, capa `screenshots[0]` |
| F-10 | MINOR | 11 | spec.md §1 | fixed | referência errada à Q-004 removida |
| F-11 | MINOR | 11 | spec.md §6 | fixed | desvio `tests/content/**` → `tests/unit/content-*.test.ts` registrado |
| F-12 | MINOR | 7 | spec.md §6 | fixed | nota sobre `zod` transitivo de desenvolvimento no lock |

## Premissas

| Premissa | State | Evidence or owner |
|----------|-------|-------------------|
| `zod`, `yaml` e `@mdx-js/mdx` rodam no Vitest 5.1.2 e no `next build` (Next 16.4.6) em Node 24 | verified (protótipo do autor, 2026-11-26, fora do repositório); código real: untested | executor, tarefas 1 a 8 e 12 |
| `contentDir` relativo funciona dentro do `next build` | untested | executor, tarefa 12 |
| `.gitattributes` força LF nos `.mdx` | verified | `.gitattributes:2` |

## Round 2 — 2026-11-26

- **Mode:** delta
- **Verdict:** READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 0 · MINOR 4

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-01 a F-12 | — | — | rodada 1 | fixed | confirmados um a um pelo auditor |
| N-01 | MINOR | 10 | spec.md §4.9 `content-load`, E-005 | fixed | casos de `listProjectSlugs` (sem `projects/`, arquivo solto, `.gitkeep`, nome inválido) entraram no teste e na E-005 |
| N-02 | MINOR | 3 | spec.md §4.5 | fixed | pasta ausente (`contentDir`, `projects/`, `site/`) vira problema listado, sem lançar |
| N-03 | MINOR | 3 | spec.md §4.5 passo 6 | fixed | "existe" = pasta com slug válido, o mesmo conjunto de `listProjectSlugs` |
| N-04 | MINOR | 1 | spec.md §4.9, E-006 | fixed | caso de chave desconhecida em `period` e lista da E-006 alinhada ao §4.9 |
