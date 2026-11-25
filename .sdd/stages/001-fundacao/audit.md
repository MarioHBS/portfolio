# Audit — Stage 001: fundacao

## Round 1 — 2026-11-25

- **Mode:** full
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 3 · MAJOR 5 · MINOR 9

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-01 | BLOCKER | 2, 14 | spec §4.9 `output.test.ts`; E-008 | fixed | O teste de hosts em `.js` falharia (o React e o Next trazem URLs em strings). Agora só varre `googleapis`/`gstatic` em tudo e URLs externas em atributos e `url()` de `.html` e `.css`; medido no `out/` do protótipo. |
| F-02 | BLOCKER | 10, 13 | spec §4.2, §4.3, §4.10 | fixed | No protótipo, `tsc --noEmit` passou sem `next-env.d.ts` (o código importa `next/*`), então a falha prevista não se reproduziu. Mesmo assim `typecheck` virou `next typegen && tsc --noEmit` e E-002, E-003 e E-018 exigem prova em cópia limpa (spec §6, tarefa 17). |
| F-03 | BLOCKER | 10, 3 | spec §4.4 layout; lint | fixed | Confirmado no protótipo: `no-sync-scripts` e `no-html-link-for-pages` são erros. A spec manda `eslint-disable-next-line` justificado no `<script>` e `next/link` na raiz e no 404; o lint do protótipo passou com isso. |
| F-04 | MAJOR | 10, 3 | spec §4.5 `ThemeToggle` | fixed | A spec fixa `useSyncExternalStore` com `getServerSnapshot` nulo e proíbe `setState` em `useEffect`; o padrão passou no lint do protótipo. |
| F-05 | MAJOR | 9, 4 | spec §4.6 `not-found`; E-014 | fixed | Medido no Chromium: um único `html` no DOM, `lang="pt-BR"`, sem `pageerror`. E-014 passou a exigir isso, mais ausência de console com `hydrat`; o ruído de prefetch 404 do `serve` é filtrado e documentado. |
| F-06 | MAJOR | 9, 2 | spec §4.4 `main`; E-015 | fixed | Confirmado: sem `tabIndex` o foco fica no `body`. A spec exige `tabIndex={-1}` no `main` (com `main:focus { outline: none }`); verificado no Chromium (`activeElement.id === "conteudo"`). |
| F-07 | MAJOR | 11, 3 | spec §4.4; ADR-006; backlog `projetos` | fixed | O dono escolheu os mesmos caminhos nos dois idiomas. Registrado no Amendment 1 do ADR-006 (que também completa Decision e Consequences); footprint do backlog alinhado a `projetos`. |
| F-08 | MAJOR | 14, 3 | spec §4 abertura e §4.1 | fixed | O protótipo foi estendido (ESLint, Vitest, Playwright/Chromium, markdownlint, CSS Modules, Space Grotesk com `variable`, `theme-init.js` final). A abertura do §4 agora separa o que foi verificado do que não foi. |
| F-09 | MINOR | 2, 3 | spec §4.9 `theme.spec.ts`; E-012 | fixed | Confirmado: o glob amplo aborta o CSS. A spec fixa `**/_next/static/**/*.js`. |
| F-10 | MINOR | 1, 2 | spec §3, §4.7, §4.8 | fixed | Novas evals: E-022 (CSS só com tokens), E-023 (fontes aplicadas), E-024 (Header, `aria-current`, `lang`, faixa do Início); lint com `react/jsx-no-literals` (testado no protótipo). |
| F-11 | MINOR | 13 | todo tarefas 3 a 8 e 14 | fixed | `verified by` das tarefas 3 a 9 aponta o que roda naquele ponto; tarefa 14 só com pedido e autorização do dono, na hora. |
| F-12 | MINOR | 3 | spec §3 item 7 | fixed | `git init -b main`. |
| F-13 | MINOR | 9, 11 | spec §4.4, §4.6, §4.8 | fixed | Nomes de idioma em `LANGUAGE_NAMES`; `theme-init.js` também na raiz e no 404; `<noscript>` removido. |
| F-14 | MINOR | 7 | spec §4.10 | fixed | `permissions: contents: read` no CI. As ações ficam na tag maior `@v7` (conferida em 2026-11-25). |
| F-15 | MINOR | 3 | spec §4.2, §4.3, §4.6 | fixed | Fixados: `license`, config do Vitest, regras do markdownlint (MD013 desligada), textos de `siteName` e `Metadata.title`, `.gitignore` de `.sdd/.pre-fix-backup/` e artefatos gerados no `Touches`. |
| F-16 | MINOR | 14 | spec §6 Node | fixed | Plano B no Node 25 removido (o Vitest 5.1.2 não o aceita); sem Node 24, parar e avisar. |
| F-17 | MINOR | 9 | spec §4.5 foco e contraste | fixed | Foco na faixa usa `--band-ink`; `--line` só decorativo; bordas de controle usam `--accent` (≥ 3:1). |

> `State` is `open`, `fixed` or `dismissed`. A dismissed finding needs the owner's reason in
> `Pointer`. A finding keeps its id across rounds; its last row decides its state.

## Premises

| Premise | State | Evidence or owner |
|---------|-------|-------------------|
| Next 16.4.6 + next-intl 4.16.2 exportam `/`, `/pt/`, `/en/` e `404.html` com `trailingSlash` | verified | protótipo `out/` (scratchpad `spike`) |
| `next/font/google` (Inter e Space Grotesk com `variable`) não deixa referência a Google no HTML e no CSS | verified | grep no `out/` do protótipo; 0 ocorrências |
| `theme-init.js` síncrono resolve o flash e o CSS de três blocos funciona | verified | Chromium: fundo escuro com JS abortado e sistema claro |
| ESLint 9 + `eslint-config-next` 16.4.6 passam com `--max-warnings 0` nos padrões da spec | verified | lint do protótipo com 0 erros e 0 avisos; a regra `react/jsx-no-literals` foi provada só acusando texto fixo nos stubs (7 erros esperados), pois o código real usa catálogos |
| `tsc --noEmit` passa num clone limpo | verified no protótipo; a prova em cópia limpa do projeto real fica na tarefa 17 | `typegen` incluído por segurança |
| O 404 estático (script, `tokens.css`, JSON, `next/link`) funciona na hidratação com `<html>` aninhado | verified | Chromium: um `html`, `lang="pt-BR"`, tema aplicado, sem `pageerror` (rodada 2); com `global.css` e na raiz: untested (executor, E-004, E-009, E-014) |
| `serve` imita a Vercel (404.html, barra final) | verified só para o `serve`; Vercel untested | dono, E-021 |
| Node 24 instala e passa tudo | untested | executor, antes da tarefa 1 (spec §6) |
| Contrastes AA nos dois temas | verified | cálculo WCAG feito duas vezes (levantamento e auditoria) |
| Dono autoriza o remoto privado e liga a Vercel | untested | dono (E-020, E-021) |

## Round 2 — 2026-11-25

- **Mode:** delta
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 2 · MINOR 7

Os 17 achados da rodada 1 foram confirmados como resolvidos pelo auditor (F-01 a F-17: `fixed`). Achados novos, todos tratados depois da rodada:

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-18 | MAJOR | 3, 2 | spec §4.9 `css-tokens-only` × §4.5 | fixed | Escala de texto `--text-sm` a `--text-2xl` definida em §4.5 (valores do protótipo C); o detector aceita `font-size` só como `var(--text-...)` ou `inherit`. |
| F-19 | MAJOR | 14, 10, 9 | spec §4.6 `not-found`; E-014 | fixed | 404 completo medido no protótipo (Chromium, sistema claro e escuro): um `html`, `lang="pt-BR"`, `theme-init.js` aplicado, sem `pageerror`; local do script fixado (`<head>` do `<html>` aninhado) e `suppressHydrationWarning`. |
| F-20 | MINOR | 13, 1 | todo tarefas 1, 3, 10 | fixed | E-001 e E-016 agora têm tarefa que os fecha. |
| F-21 | MINOR | 13 | todo tarefa 4 | fixed | Tarefa 4 usa `npx tsc --noEmit`; o `typecheck` completo fica na tarefa 10. |
| F-22 | MINOR | 2 | spec §4.9 i18n.spec; E-014 | fixed | Filtro por tipo da mensagem: nenhum `console.error` além de "Failed to load resource", mais `pageerror`. |
| F-23 | MINOR | 2 | spec §4.9 theme.spec; E-023 | fixed | Exige `status === "loaded"` em `document.fonts` para Inter e Space Grotesk. |
| F-24 | MINOR | 9, 11 | spec §4.5, §4.4, §4.6 | fixed | Valor de reserva dentro de `var()` nas fontes; `suppressHydrationWarning` no `(root)` e no 404. |
| F-25 | MINOR | 3, 2 | spec §4.6, §4.5 | fixed | Textos fixos nos dois idiomas listados; rótulo do `ThemeToggle` com separador ` · `. |
| F-26 | MINOR | 11, 1 | evals E-017, E-022; discovery.json; Premises | fixed | E-017 e E-022 alinhadas ao spec; footprint do `discovery.json` corrigido; premissa do lint anotada. |

## Round 3 — 2026-11-25

- **Mode:** delta
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 1 · MINOR 6

F-18 a F-26 foram confirmados como resolvidos pelo auditor. Achados novos, tratados depois da rodada:

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-27 | MAJOR | 13 | todo tarefa 6 | fixed | A tarefa 6 verifica com `eslint` e `tsc` (não há `src/app` ainda); `out/theme-init.js` passou para a tarefa 8. |
| F-28 | MINOR | 3, 2 | spec §4.5, §4.8; E-023 | fixed | `global.css` ganhou `h1, h2, h3 { font-family: var(--font-display) }` e `body` usa `--text-md`; §4.8 mapeia cada tamanho (`--text-2xl` só no `h1` do Início). |
| F-29 | MINOR | 3, 2 | spec §4.5, §4.8, §4.9 | fixed | A faixa leva `className={`band ${styles.hero}`}` (classe global mais a do módulo). |
| F-30 | MINOR | 3 | spec §6 × §4.6 e raiz | fixed | `prefetch={false}` fixado na raiz e no 404; §6 virou só nota do filtro do teste. |
| F-31 | MINOR | 2, 11 | spec Touches | fixed | `test-results/**`, `playwright-report/**` e `tsconfig.tsbuildinfo` incluídos. |
| F-32 | MINOR | 14 | spec §4 abertura e §4.6 | fixed | `LANGUAGE_NAMES` moveu para `src/i18n/languages.ts` (como no protótipo, sem importar `next-intl`); o 404 com `global.css` entrou em "Não verificado". |
| F-33 | MINOR | 1, 3 | spec §4.6 | fixed | Chaves `Common.language.pt/en` removidas; `NotFound.*` com redação livre explícita. |

## Round 4 — 2026-11-25

- **Mode:** delta
- **Verdict:** READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 0 · MINOR 4

F-27 a F-33 foram confirmados como resolvidos pelo auditor. Achados novos, todos MINOR, tratados antes do lock:

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-34 | MINOR | 1, 3 | spec §4.6; todo tarefa 4 | fixed | O 404 mostra, por idioma, `h1` = `NotFound.title`, `p` = `NotFound.body` e um link de volta com `NotFound.home`; `languages` entrou na lista da tarefa 4. |
| F-35 | MINOR | 3, 14 | spec §4 e §4.3 | fixed | `include` do `tsconfig` fixado por extenso; a causa real do `*.module.css` sem declaração (tipos importados de `"next"`) medida e anotada. |
| F-36 | MINOR | 14 | audit.md Premises | fixed | A premissa do 404 agora diz que só `tokens.css` foi medido. |
| F-37 | MINOR | 14 | spec §4 "Não verificado" | fixed | Raiz com `theme-init.js` e `eslint-disable`, e `global.css` no `(root)` e no 404, listados como não verificados. |
