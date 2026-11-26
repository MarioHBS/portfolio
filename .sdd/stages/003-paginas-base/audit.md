# Audit — Stage 003: paginas-base

## Round 1 — 2026-11-26

- **Mode:** full
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 1 · MAJOR 2 · MINOR 8

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-01 | BLOCKER | 11 | spec.md §1, §3.10, §4.11; todo 8; E-008 | fixed | o caso de URL externa de `output.test.ts` (001) é ajustado: `src`, `action` e `url()` externos seguem proibidos, `href` externo só com `rel="noopener noreferrer"` e host permitido |
| F-02 | MAJOR | 3 | spec.md §4.11 | fixed | JSON literal do segundo grupo `dados-ia` de `about.stack` |
| F-03 | MAJOR | 2 | spec.md §4.11, E-009 | fixed | varredura de `nome@example.com` em html, txt e js; `mailto:` só em html e txt de `contato/`; "juntos" = `user@domain` |
| F-04 | MINOR | 10 | E-016 | fixed | exatamente 3 supressões de `no-sync-scripts` |
| F-05 | MINOR | 3 | spec.md §4.5, §4.8 | fixed | parênteses dentro de `Common.external`; sem texto literal no JSX |
| F-06 | MINOR | 3 | spec.md §4.6, §4.8 | fixed | Ficha com `h2` oculto; Início sem `generateMetadata`; marca sem `aria-current` |
| F-07 | MINOR | 13 | todo.md | fixed | conteúdo real antes dos testes; tarefa 13 cita E-017, E-021 e E-022 |
| F-08 | MINOR | 10 | spec.md §4.11 | fixed | teste de desempate troca `order: 3` por `1` e espera `[destaque, secundario, ia]` |
| F-09 | MINOR | 11 | spec.md §4.11, §6; E-019 | fixed | `vi.stubEnv` nos testes e aviso de que o `verify` assume o modo desligado |
| F-10 | MINOR | 12 | spec.md §6; backlog | fixed | `hideWhenConservative` registrado no backlog de curriculo-e-github e conteudo-destaques; capturas públicas como limitação aceita |
| F-11 | MINOR | 8 | spec.md §4.10; E-014 | fixed | `playwright.config.ts` falha com mensagem clara se faltar uma saída; e2e sem `console.error` na hidratação |

## Premissas

| Premissa | State | Evidence or owner |
|----------|-------|-------------------|
| `distDir` define o destino do export e não cria `out/` | verified (protótipo do autor e leitura do código do Next pelo auditor) | `export/utils.js:23-29` |
| `process.env` vence o `.env.local` | verified (protótipo e `@next/env`) | — |
| `next/image` com `unoptimized` e SVG de `public/` | verified (protótipo do autor, 2026-11-26); no projeto real: untested | executor, tarefas 6 e 8 |
| Três `webServer` do Playwright e `spawnSync` do Next no Windows | untested | executor, tarefas 7 e 9 (a medir antes de implementar, spec §6) |
| `useSyncExternalStore` no `EmailLink` hidrata sem erro | untested | executor, e2e da variante `fixture` |

## Round 2 — 2026-11-26

- **Mode:** delta
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 1 · MAJOR 1 · MINOR 6

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-01 a F-11 | — | — | rodada 1 | fixed | confirmados um a um pelo auditor (F-06 com resíduo N-03) |
| N-01 | BLOCKER | 11 | spec.md Touches | fixed | ADR-002 (Amendment 3) e ADR-007 entram em `Touches` |
| N-02 | MAJOR | 11 | spec.md Supersedes | fixed | `Supersedes (partially)` também cita a 001 (o guarda de URL externa, playwright, verify, ci, next.config, placeholders) |
| N-03 | MINOR | 3 | spec.md §4.6 | fixed | só Sobre e Contato exportam `generateMetadata` |
| N-04 | MINOR | 3 | spec.md §4.5 | fixed | `year` e `name` nas duas partes |
| N-05 | MINOR | 2 | spec.md §4.11, E-009 | fixed | `nome@example.com` é o texto procurado |
| N-06 | MINOR | 12 | backlog.md publicacao | fixed | tarefa de e-mail e LinkedIn e `content/site/**` no footprint |
| N-07 | MINOR | 13 | todo.md, E-006, spec §4.11 | fixed | teste de `facts` no conteúdo real; E-016 fecha na tarefa 6; medição antes da tarefa 5; ordem da "terceira pasta" fixada |
| N-08 | MINOR | 10 | E-021 | fixed | base `af82a4c`; exemplos de e-mail sem TLD |

## Round 3 — 2026-11-26

- **Mode:** delta
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 1 · MINOR 3

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| N-01 a N-08 | — | — | rodada 2 | fixed | confirmados um a um pelo auditor |
| F3-01 | MAJOR | 3 | spec.md §4.11 e2e `fixture`, E-014 | fixed | o link do item `Python` é `exemplo-ia`, e o texto é `exemplo-secundario` |
| F3-02 | MINOR | 13 | todo.md tarefa 2 | fixed | E-006 fecha na tarefa 4 e E-016 na 6 |
| F3-03 | MINOR | 13 | todo.md tarefa 5, spec.md §6 | fixed | as duas listas de medição alinhadas, numa cópia descartável |
| F3-04 | MINOR | 10 | E-016 | fixed | erro de digitação |

## Round 4 — 2026-11-26

- **Mode:** delta
- **Verdict:** READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 0 · MINOR 0

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F3-01 a F3-04 | — | — | rodada 3 | fixed | confirmados um a um pelo auditor; nenhuma regressão |
